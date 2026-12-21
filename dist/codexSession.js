import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { basename } from 'node:path';
import { COMPOSE_PROMPT, EXPLORE_PROMPT, STYLE_PROMPT } from './designPrompts.js';
/** One private stdio transport per project. Starting a thread makes no model request. */
export class CodexSession {
    constructor(options, instructions) {
        this.options = options;
        this.instructions = instructions;
        this.requests = new Map();
        this.nextId = 0;
        this.threads = new Map();
        this.closed = false;
        this.child = spawn(options.binary ?? 'codex', ['app-server', '--stdio'], { cwd: options.cwd });
        this.child.stderr.resume();
        this.child.on('error', () => this.close());
        this.child.stdin.on('error', () => this.close());
        this.child.on('close', () => this.close());
        createInterface({ input: this.child.stdout }).on('line', line => {
            let msg;
            try {
                msg = JSON.parse(line);
            }
            catch {
                return;
            }
            if (msg.method && msg.id !== undefined) {
                // The overlay is non-interactive. Never grant tool/permission requests.
                this.write({ id: msg.id, error: { code: -32601, message: 'Not supported in Fieldwork' } });
            }
            else if (msg.method) {
                if (this.active && msg.params?.threadId === this.active.threadId)
                    this.active.onEvent(msg.method, msg.params);
            }
            else {
                const request = this.requests.get(msg.id);
                this.requests.delete(msg.id);
                if (msg.error)
                    request?.reject(new Error(msg.error.message));
                else
                    request?.resolve(msg.result);
            }
        });
        this.ready = this.call('initialize', { clientInfo: { name: 'design_ide', version: '0.2.0' }, capabilities: options.compose ? { experimentalApi: true } : undefined }).then(() => {
            this.write({ method: 'initialized', params: {} });
        });
        // Prepare model-independent resources before the first stroke.
        void this.thread('style').catch(() => this.close());
    }
    write(data) {
        if (!this.closed)
            this.child.stdin.write(JSON.stringify(data) + '\n');
    }
    call(method, params) {
        if (this.closed)
            return Promise.reject(new Error('Codex connection closed'));
        const id = ++this.nextId;
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                this.requests.delete(id);
                reject(new Error('Codex timed out starting ' + method));
            }, 12000);
            this.requests.set(id, {
                resolve: value => { clearTimeout(timeout); resolve(value); },
                reject: error => { clearTimeout(timeout); reject(error); }
            });
            this.write({ id, method, params });
        });
    }
    thread(mode) {
        const existing = this.threads.get(mode);
        if (existing)
            return existing;
        const created = this.ready.then(() => this.call('thread/start', mode === 'compose' ? {
            model: this.options.model, ephemeral: true, environments: [], isolatedDynamicTools: true, dynamicTools: [],
            baseInstructions: 'You are an incremental frontend source editor. No tools or external access.', developerInstructions: COMPOSE_PROMPT
        } : {
            cwd: this.options.cwd, model: this.options.model, approvalPolicy: 'never',
            sandbox: mode === 'edit' ? this.options.sandbox ?? 'workspace-write' : 'read-only',
            ephemeral: mode !== 'edit',
            developerInstructions: mode === 'style' ? STYLE_PROMPT : mode === 'explore' ? EXPLORE_PROMPT : this.instructions
        })).then(({ thread }) => thread.id);
        this.threads.set(mode, created);
        return created;
    }
    get available() { return !this.closed; }
    prepareComposer() {
        void this.thread('compose').catch(() => this.threads.delete('compose'));
    }
    close() {
        if (this.closed)
            return;
        this.closed = true;
        const error = new Error('Codex connection closed');
        for (const request of this.requests.values())
            request.reject(error);
        this.requests.clear();
        this.active?.reject(error);
        this.active = undefined;
        this.child.stdin.end();
        this.child.kill('SIGTERM');
    }
    async run(prompt, mode, handlers, image, onPatch) {
        const threadId = await this.thread(mode);
        const fast = mode === 'style' || mode === 'compose';
        const input = [{ type: 'text', text: prompt, text_elements: [] }];
        if (image)
            input.push({ type: 'localImage', path: image });
        let text = '';
        let messageId = '';
        const effort = this.options.reasoningEffort ?? 'low';
        await new Promise((resolve, reject) => {
            const append = (id, chunk) => {
                const token = (messageId && messageId !== id ? '\n\n' : '') + chunk;
                messageId = id;
                if (fast && !text)
                    handlers.onActivity?.('generating');
                text += token;
                if (fast) {
                    handlers.onDelta?.(token);
                    onPatch?.(text);
                }
                else
                    handlers.onChunk(token);
            };
            this.active = { threadId, reject, onEvent: (method, p) => {
                    const item = p.item;
                    if (mode === 'edit' && (method === 'item/fileChange/patchUpdated' || method === 'item/started' && item.type === 'fileChange')) {
                        for (const change of p.changes ?? item?.changes ?? []) {
                            if (change.kind?.type === 'update' && !change.kind.move_path)
                                handlers.onPatch?.(change.path, change.diff);
                        }
                    }
                    if (method === 'item/agentMessage/delta')
                        append(p.itemId, p.delta);
                    if (method === 'item/started') {
                        if (item.type === 'webSearch' && !fast)
                            handlers.onActivity?.('searching', item.query?.slice(0, 120));
                        if (item.type === 'commandExecution')
                            handlers.onActivity?.('reading');
                        if (item.type === 'fileChange')
                            handlers.onActivity?.('editing', basename(item.changes?.[0]?.path ?? ''));
                        if (item.type === 'agentMessage' && !fast && item.phase === 'final_answer')
                            handlers.onActivity?.('replying');
                    }
                    if (method === 'item/completed') {
                        if (item.type === 'webSearch' && !fast) {
                            if (item.action?.url)
                                handlers.onSource?.(item.action.url);
                            if (Array.isArray(item.results))
                                for (const hit of item.results.slice(0, 4)) {
                                    if (typeof hit?.url === 'string')
                                        handlers.onSource?.(hit.url, hit.title);
                                }
                        }
                        if (item.type === 'agentMessage' && messageId !== item.id)
                            append(item.id, item.text);
                        if (item.type === 'fileChange' && item.status === 'completed') {
                            for (const change of item.changes ?? [])
                                handlers.onActivity?.('changed', basename(change.path));
                        }
                    }
                    if (method === 'turn/completed') {
                        if (p.turn.status === 'completed')
                            resolve();
                        else
                            reject(new Error(p.turn.error?.message || 'Codex stopped before finishing.'));
                    }
                } };
            this.call('turn/start', { threadId, input, effort: effort === 'inherit' ? undefined : effort }).catch(reject);
        }).finally(() => { this.active = undefined; });
        return { text, threadId };
    }
}
//# sourceMappingURL=codexSession.js.map