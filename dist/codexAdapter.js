import { spawn, spawnSync } from 'node:child_process';
import { CodexSession } from './codexSession.js';
import { EDIT_PROMPT } from './designPrompts.js';
export class CodexAdapter {
    constructor(options) {
        this.options = options;
        this.provider = 'codex';
        this.running = false;
        this.current = null;
        this.cwd = options.cwd;
        this.binary = options.binary ?? 'codex';
        this.model = options.model;
        this.effort = options.reasoningEffort ?? 'low';
        this.sandbox = options.sandbox ?? 'workspace-write';
        this.systemPromptAppend = options.systemPromptAppend ?? EDIT_PROMPT;
    }
    isAvailable() {
        try {
            return spawnSync(this.binary, ['--version'], { timeout: 10000, encoding: 'utf8' }).status === 0;
        }
        catch {
            return false;
        }
    }
    get busy() {
        return this.running || this.current !== null;
    }
    warmUp() {
        if (!this.session?.available)
            this.session = new CodexSession({
                binary: this.binary, cwd: this.cwd, sandbox: this.sandbox, model: this.model, reasoningEffort: this.effort, compose: this.options.compose
            }, this.systemPromptAppend);
        if (this.options.compose)
            this.session.prepareComposer();
    }
    abort() {
        this.session?.close();
        this.session = undefined;
        this.running = false;
        this.current?.kill('SIGTERM');
        this.current = null;
    }
    send(prompt, handlers, imagePath, patch, explore = false, source) {
        if (this.busy) {
            handlers.onError('Agent is still working on the previous message.');
            return;
        }
        if (this.session?.available) {
            this.running = true;
            void this.stream(this.session, prompt, handlers, imagePath, patch, explore, source);
            return;
        }
        if (explore)
            return handlers.onError('Explore requires the live Codex connection.');
        const fullPrompt = `${this.systemPromptAppend}\n\n${prompt}`;
        const image = imagePath ? ['--image', imagePath] : [];
        const settings = [
            ...(this.model ? ['-m', this.model] : []),
            ...(this.effort === 'inherit' ? [] : ['-c', `model_reasoning_effort="${this.effort}"`])
        ];
        const args = this.threadId
            ? ['exec', 'resume', '--json', ...settings, ...image, '--', this.threadId, fullPrompt]
            : ['exec', '--json', '-C', this.cwd, '-s', this.sandbox, ...settings, ...image, '--', fullPrompt];
        const child = spawn(this.binary, args, { cwd: this.cwd, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env } });
        this.current = child;
        let buffer = '';
        let fullText = '';
        let stderrTail = '';
        child.stdout.setEncoding('utf8');
        child.stdout.on('data', (data) => {
            if (this.current !== child)
                return;
            buffer += data;
            let newline = buffer.indexOf('\n');
            while (newline !== -1 && this.current === child) {
                const line = buffer.slice(0, newline).trim();
                buffer = buffer.slice(newline + 1);
                newline = buffer.indexOf('\n');
                if (!line)
                    continue;
                try {
                    const event = JSON.parse(line);
                    if (event.type === 'thread.started' && event.thread_id)
                        this.threadId = event.thread_id;
                    if (event.type === 'item.started' && event.item?.type === 'command_execution')
                        handlers.onActivity?.('reading');
                    if (event.type === 'item.started' && event.item?.type === 'file_change')
                        handlers.onActivity?.('editing');
                    if (event.type === 'item.completed' && event.item?.type === 'file_change' && event.item.status === 'completed')
                        handlers.onActivity?.('changed');
                    // CLI cleanup (notably MCP shutdown) can outlive the actual turn by seconds.
                    // Older CLI versions without terminal events still use the close handler.
                    if (event.type === 'turn.completed') {
                        this.current = null;
                        handlers.onDone(fullText, this.threadId);
                    }
                    if (event.type === 'turn.failed') {
                        this.current = null;
                        handlers.onError(event.error?.message || 'Codex could not complete the change.');
                    }
                    if (event.type === 'item.completed' && event.item?.type === 'agent_message' && event.item.text) {
                        if (event.item.phase === 'final_answer')
                            handlers.onActivity?.('replying');
                        // Each completed item is a whole message, not a token delta.
                        const text = (fullText ? '\n\n' : '') + String(event.item.text);
                        fullText += text;
                        handlers.onChunk(text);
                    }
                }
                catch {
                    // Ignore non-JSON diagnostic lines from the CLI.
                }
            }
        });
        child.stderr.setEncoding('utf8');
        child.stderr.on('data', (data) => (stderrTail = (stderrTail + data).slice(-2000)));
        child.on('error', (error) => {
            if (this.current !== child)
                return;
            this.current = null;
            handlers.onError(`Failed to launch ${this.binary}: ${error.message}`);
        });
        child.on('close', (code) => {
            if (this.current !== child)
                return;
            this.current = null;
            // A progress message does not mean the requested edit succeeded.
            if (code === 0)
                handlers.onDone(fullText, this.threadId);
            else
                handlers.onError(`Agent exited with code ${code}. ${stderrTail.trim()}`.trim());
        });
    }
    async stream(session, prompt, handlers, image, patch, explore = false, source) {
        try {
            if (source && !explore && this.sandbox !== 'read-only') {
                handlers.onActivity?.('composing', 'Reading source');
                let conflict;
                const result = await session.run(source.prompt + '\n' + prompt, 'compose', handlers, image, output => {
                    if (session !== this.session || conflict)
                        return;
                    try {
                        source.push(output, (...args) => handlers.onEdit?.(...args), handlers.onWriting);
                        const draft = source.preview(output);
                        if (draft)
                            handlers.onWriting?.(draft);
                    }
                    catch (e) {
                        conflict = e;
                    }
                });
                if (session !== this.session)
                    return;
                let complete = false;
                if (!conflict) {
                    try {
                        complete = source.finish(result.text, (...args) => handlers.onEdit?.(...args), handlers.onWriting);
                    }
                    catch (e) {
                        conflict = e;
                    }
                }
                handlers.onWriting?.();
                if (conflict) {
                    this.running = false;
                    handlers.onError(conflict.message);
                    return;
                }
                if (complete) {
                    this.running = false;
                    handlers.onDone('Implemented in ' + [...source.changes].map(file => '`' + file + '`').join(', ') + '.', result.threadId);
                    return;
                }
                if (source.maxWidth) {
                    this.running = false;
                    handlers.onError('Stopped at the mobile CSS boundary. ' + (source.changes.size ? 'Review the mobile rules already saved.' : 'No edits saved.'));
                    return;
                }
                handlers.onActivity?.('reading', result.text.trim() === 'MORE' ? 'Checking project context' : 'Continuing in source');
                prompt += '\nLive edits already saved in: ' + ([...source.changes].join(', ') || 'no files') + '. These edits are partial. Inspect what remains and implement any missing layout, styling or behavior before replying.';
            }
            if (patch && !explore && this.sandbox !== 'read-only') {
                handlers.onActivity?.('matching', patch.file);
                let count = 0;
                const { text, threadId } = await session.run(patch.prompt, 'style', handlers, undefined, output => {
                    if (session !== this.session)
                        return;
                    const draft = patch.writing?.(output);
                    if (draft)
                        handlers.onWriting?.(draft);
                    const changes = patch.preview?.(output);
                    if (!changes || changes.length <= count || session !== this.session)
                        return;
                    count = changes.length;
                    handlers.onStyles?.(changes);
                });
                if (session !== this.session)
                    return;
                handlers.onActivity?.('editing', patch.file);
                let receipt;
                try {
                    receipt = patch.apply(text);
                }
                catch (error) {
                    // A local conflict invalidates this patch, not the warm Codex thread.
                    this.running = false;
                    handlers.onError(error instanceof Error ? error.message : 'Could not save stylesheet.');
                    return;
                }
                if (receipt) {
                    this.running = false;
                    handlers.onActivity?.('changed', patch.file);
                    handlers.onDone(receipt.message, threadId, receipt.saved);
                    return;
                }
                handlers.onStyles?.([]);
                handlers.onWriting?.();
                handlers.onActivity?.('reading', 'Full edit');
            }
            const result = await session.run(prompt, explore ? 'explore' : 'edit', handlers, image);
            if (session !== this.session)
                return;
            this.running = false;
            handlers.onDone(result.text, result.threadId);
        }
        catch (error) {
            if (session !== this.session)
                return;
            this.running = false;
            session.close();
            handlers.onError(error instanceof Error ? error.message : 'Codex edit failed');
        }
    }
}
//# sourceMappingURL=codexAdapter.js.map