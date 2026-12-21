// Vite plugin: injects the Fieldwork overlay into the app's HTML during dev
// and boots the daemon alongside the Vite dev server.
import { readFileSync } from 'node:fs';
import { parse } from 'parse5';
import { isClientSource } from './sourceStream.js';
import { relative, resolve } from 'node:path';
import { daemonHealth, startDaemon } from './daemon.js';
import { DEFAULT_DAEMON_PORT } from './protocol.js';
export function viteAllowedOrigins(appPort, https = false, resolvedLocalUrls = []) {
    const protocol = https ? 'https' : 'http';
    const origins = resolvedLocalUrls.flatMap((url) => {
        try {
            return [new URL(url).origin];
        }
        catch {
            return [];
        }
    });
    return [...new Set([
            ...origins,
            `${protocol}://127.0.0.1:${appPort}`,
            `${protocol}://localhost:${appPort}`
        ])];
}
// Trace only client imports rooted in the project's own entry document.
// Do not enumerate the whole Vite graph: it can include unrelated requests.
export function clientSources(root, graph) {
    const files = new Set(['index.html']);
    const queue = [];
    function visit(node) {
        if ('tagName' in node) {
            const attr = (name) => node.attrs.find(a => a.name === name)?.value;
            const url = node.tagName === 'script' ? attr('src') : node.tagName === 'link' && attr('rel') === 'stylesheet' ? attr('href') : undefined;
            if (url && !/^(?:[\w-]+:|\/\/)/.test(url))
                queue.push(url.replace(/^(?:\.\/|\/)/, ''));
        }
        if ('childNodes' in node)
            node.childNodes.forEach(visit);
    }
    visit(parse(readFileSync(resolve(root, 'index.html'), 'utf8')));
    for (const path of queue) {
        if (!isClientSource(path) || files.has(path))
            continue;
        files.add(path);
        if (files.size > 16)
            return [];
        const mod = graph.getModuleById(resolve(root, path).split('\\').join('/'));
        for (const child of mod?.importedModules ?? []) {
            if (child.file && !child.id?.includes('?'))
                queue.push(relative(root, child.file).split('\\').join('/'));
        }
    }
    return [...files];
}
export function designIDE(options = {}) {
    const port = options.port ?? DEFAULT_DAEMON_PORT;
    const enabled = options.enabled ?? true;
    let daemon = null;
    let isDev = false;
    let daemonReady = false;
    const documents = new Set();
    let daemonBoot = Promise.resolve();
    return {
        name: 'design-ide',
        apply: 'serve',
        config(config) {
            if (!enabled)
                return;
            // Vite compiles deny patterns before configResolved. Keep the default
            // exclusions as well as any explicit project patterns (arrays merge).
            return { server: {
                    watch: { ignored: ['**/.design-ide/**'] },
                    fs: { deny: [...(config.server?.fs?.deny ? [] : ['.env', '.env.*', '*.{crt,pem}', '**/.git/**']), '**/.design-ide/**'] }
                } };
        },
        configResolved(config) {
            isDev = config.command === 'serve';
        },
        configureServer(server) {
            if (!enabled)
                return;
            daemonBoot = new Promise((resolveBoot) => {
                const boot = async () => {
                    try {
                        const address = server.httpServer?.address();
                        const appPort = address && typeof address !== 'string' ? address.port : (server.config.server.port ?? 5173);
                        const appOrigins = viteAllowedOrigins(appPort, Boolean(server.config.server.https), server.resolvedUrls?.local ?? []);
                        const existing = await daemonHealth(port);
                        if (existing) {
                            const originsMatch = appOrigins.every((origin) => existing.allowedOrigins?.includes(origin));
                            if (resolve(existing.projectRoot) === resolve(server.config.root) && originsMatch) {
                                daemonReady = true;
                                server.config.logger.info(`[fieldwork] reusing daemon on :${port}`);
                                return;
                            }
                            const reason = resolve(existing.projectRoot) !== resolve(server.config.root)
                                ? `belongs to ${existing.projectRoot}`
                                : 'was started for a different Vite origin';
                            server.config.logger.error(`[fieldwork] port ${port} ${reason}; restart it or choose another Fieldwork port for ${server.config.root}`);
                            return;
                        }
                        daemon = await startDaemon({
                            port,
                            projectRoot: server.config.root,
                            designSystem: options.designSystem,
                            agentProvider: options.agentProvider,
                            claudeBinary: options.claudeBinary,
                            codexBinary: options.codexBinary,
                            codexModel: options.codexModel,
                            codexReasoningEffort: options.codexReasoningEffort,
                            liveStylesheets: options.liveStylesheets,
                            liveSources: options.liveSources === 'auto' ? () => clientSources(server.config.root, server.moduleGraph) : options.liveSources,
                            permissionMode: options.permissionMode,
                            skipPermissions: options.skipPermissions,
                            allowedOrigins: appOrigins
                        });
                        daemonReady = true;
                        server.httpServer?.on('close', () => daemon?.close());
                    }
                    catch (error) {
                        server.config.logger.error(`[fieldwork] failed to start daemon: ${error}`);
                    }
                    finally {
                        resolveBoot();
                    }
                };
                if (server.httpServer?.listening || !server.httpServer)
                    void boot();
                else
                    server.httpServer.once('listening', () => void boot());
            });
        },
        handleHotUpdate(ctx) {
            if (!enabled || !daemonReady || !ctx.file.endsWith('.html'))
                return;
            const raw = ctx.modules.filter(m => m.url.endsWith('?raw'));
            // An application can provide its own HTML hot boundary. Sending the
            // orphan html-proxy CSS module too makes Vite reload the entire tab.
            const accepted = raw.some(m => [...m.importers].some(parent => parent.acceptedHmrDeps.has(m)));
            const file = relative(ctx.server.config.root, ctx.file).split('\\').join('/');
            const listed = options.liveSources === 'auto' ? file === 'index.html' : options.liveSources?.includes(file);
            if (raw.length && (documents.has(ctx.file) || (listed && accepted)))
                return raw;
        },
        transformIndexHtml: { order: 'pre', async handler(html, ctx) {
                await daemonBoot;
                if (!enabled || !isDev || !daemonReady)
                    return;
                const file = ctx.server ? relative(ctx.server.config.root, ctx.filename).split('\\').join('/') : '';
                // Static documents have no framework hot boundary. Accept the HTML
                // source as a raw dependency, only for explicitly enabled entries.
                const listed = options.liveSources === 'auto' ? file === 'index.html' : options.liveSources?.includes(file);
                const plain = listed && !/<script\b/i.test(html);
                if (plain)
                    documents.add(ctx.filename);
                else
                    documents.delete(ctx.filename);
                const source = JSON.stringify(ctx.path.replace(/\/$/, '/index.html') + '?raw').replace(/</g, '\\u003c');
                return [
                    ...(plain ? [{
                            tag: 'script', attrs: { type: 'module' }, injectTo: 'body',
                            children: `import original from ${source};
            let previous = original;
            import.meta.hot.accept(${source}, next => {
              if (!next || !window.__designIde) return import.meta.hot.invalidate();
              const update = (${refreshDocument.toString()});
              if (!update(previous, next.default)) return import.meta.hot.invalidate();
              previous = next.default;
            });`
                        }] : []),
                    {
                        tag: 'script',
                        attrs: { src: `http://127.0.0.1:${port}/overlay.js`, defer: true },
                        injectTo: 'body'
                    },
                    {
                        tag: 'script',
                        children: `window.__DESIGN_IDE_PORT__ = ${port};`,
                        injectTo: 'head'
                    }
                ];
            } }
    };
}
export { designIDE as fieldwork };
export default designIDE;
// Serialized into the development entry. Only accept code via Vite's module
// graph, never via an event carrying HTML from the page or an agent message.
function refreshDocument(previous, source) {
    const parse = (html) => new DOMParser().parseFromString(html, 'text/html');
    const before = parse(previous), next = parse(source);
    if (next.querySelector('script[src],base,meta[http-equiv],link:not([rel=stylesheet])'))
        return false;
    const oldScripts = [...before.scripts];
    const scripts = [...next.scripts];
    if (oldScripts.some((s, i) => s.outerHTML !== scripts[i]?.outerHTML))
        return false;
    oldScripts.forEach(script => script.remove());
    const chrome = document.querySelector('[data-design-ide="container"]');
    if (!chrome)
        return false;
    const focus = document.activeElement?.id;
    const old = Array.from(document.body.childNodes).filter(el => el !== chrome && !(el instanceof HTMLScriptElement));
    for (const script of scripts)
        script.remove();
    // Descend only through existing containers. A new label, for example,
    // is a better pointer target than either its input or the whole page.
    const diff = (a, b) => {
        const visible = (el) => !['STYLE', 'SCRIPT', 'TEMPLATE'].includes(el.tagName);
        const oldChildren = Array.from(a.children).filter(visible);
        for (const [i, child] of Array.from(b.children).filter(visible).entries()) {
            const prev = oldChildren[i];
            if (child.isEqualNode(prev || null))
                continue;
            if (!prev || child.tagName !== prev.tagName || child.id !== prev.id || b.childElementCount !== a.childElementCount)
                return child;
            return diff(prev, child) || child;
        }
    };
    const changed = diff(before.body, next.body);
    const values = new Map(Array.from(document.querySelectorAll('input[id],textarea[id]'))
        .filter(el => !el.closest('[data-design-ide]') && el.type !== 'file').map(el => [el.id, el.value]));
    if (!oldScripts.length) {
        old.forEach(el => el.remove());
        chrome.before(...next.body.childNodes);
        for (const [key, val] of values) {
            const el = document.getElementById(key);
            if ((el instanceof HTMLInputElement && el.type !== 'file') || el instanceof HTMLTextAreaElement)
                el.value = val;
        }
        if (focus)
            document.getElementById(focus)?.focus({ preventScroll: true });
    }
    else if (!before.body.isEqualNode(next.body))
        return false;
    if (before.head.innerHTML !== next.head.innerHTML) {
        document.title = next.title;
        for (const el of document.head.querySelectorAll('style:not([data-design-ide]):not([data-vite-dev-id])'))
            el.remove();
        document.head.append(...next.head.querySelectorAll('style'));
    }
    for (const script of scripts.slice(oldScripts.length)) {
        const el = document.createElement('script');
        el.type = script.type;
        el.textContent = script.textContent;
        document.body.append(el);
    }
    window.dispatchEvent(new CustomEvent('design-ide:render', { detail: changed }));
    return true;
}
//# sourceMappingURL=vite-plugin.js.map