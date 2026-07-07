// Design IDE daemon: Hono HTTP server + WebSocket hub.
// Serves the browser overlay bundle, the design-system config, stored
// versions/drawings, and routes chat messages to the Claude Code adapter.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { WebSocketServer } from 'ws';
import { ClaudeCodeAdapter } from './claudeCodeAdapter.js';
import { DEFAULT_DAEMON_PORT } from './protocol.js';
const DEFAULT_DESIGN_SYSTEM = {
    name: 'Default',
    version: '1.0.0',
    tokens: {
        'space.4': { name: 'space.4', value: '4px', category: 'space', tier: 'primitive' },
        'space.8': { name: 'space.8', value: '8px', category: 'space', tier: 'primitive' },
        'space.12': { name: 'space.12', value: '12px', category: 'space', tier: 'primitive' },
        'space.16': { name: 'space.16', value: '16px', category: 'space', tier: 'primitive' },
        'space.24': { name: 'space.24', value: '24px', category: 'space', tier: 'primitive' },
        'radius.4': { name: 'radius.4', value: '4px', category: 'radius', tier: 'primitive' },
        'radius.8': { name: 'radius.8', value: '8px', category: 'radius', tier: 'primitive' }
    },
    presets: {},
    enforceRules: {
        banHardcodedColors: true,
        banArbitrarySpacing: true,
        banRandomZIndex: true,
        requireTokenDocumentation: false
    }
};
function packageRoot() {
    // Walk up from this file until we find our package.json.
    let dir = dirname(fileURLToPath(import.meta.url));
    for (let i = 0; i < 5; i++) {
        if (existsSync(join(dir, 'package.json')))
            return dir;
        dir = dirname(dir);
    }
    return dirname(fileURLToPath(import.meta.url));
}
/** Load design system: explicit option > design-ide.config.json > default. */
function loadDesignSystem(projectRoot, explicit) {
    if (explicit)
        return explicit;
    const configPath = join(projectRoot, 'design-ide.config.json');
    if (existsSync(configPath)) {
        try {
            return JSON.parse(readFileSync(configPath, 'utf8'));
        }
        catch (e) {
            console.warn(`[design-ide] Failed to parse ${configPath}:`, e);
        }
    }
    return DEFAULT_DESIGN_SYSTEM;
}
/** Bundle (or load prebuilt) overlay client as a single IIFE script. */
async function getOverlayBundle() {
    const root = packageRoot();
    const prebuilt = join(root, 'dist', 'overlay.js');
    const srcEntry = join(root, 'src', 'overlay', 'entry.tsx');
    // Prefer live-bundling from source when it exists (dev); fall back to prebuilt.
    if (existsSync(srcEntry)) {
        const require = createRequire(import.meta.url);
        const esbuild = require('esbuild');
        const result = await esbuild.build({
            entryPoints: [srcEntry],
            bundle: true,
            write: false,
            format: 'iife',
            platform: 'browser',
            target: 'es2020',
            jsx: 'automatic',
            minify: false,
            define: { 'process.env.NODE_ENV': '"production"' },
            absWorkingDir: root
        });
        return result.outputFiles[0].text;
    }
    if (existsSync(prebuilt))
        return readFileSync(prebuilt, 'utf8');
    throw new Error('Overlay bundle not found: build the package or run from source.');
}
function dataUrlToPng(dataUrl) {
    const base64 = dataUrl.replace(/^data:image\/\w+;base64,/, '');
    return Buffer.from(base64, 'base64');
}
export async function startDaemon(options = {}) {
    const port = options.port ?? DEFAULT_DAEMON_PORT;
    const projectRoot = resolve(options.projectRoot ?? process.cwd());
    const designSystem = loadDesignSystem(projectRoot, options.designSystem);
    const skipPermissions = options.skipPermissions ?? false;
    if (skipPermissions) {
        console.warn('[design-ide] WARNING: Auto-approving all agent actions (--dangerously-skip-permissions)');
    }
    const stateDir = join(projectRoot, '.design-ide');
    const versionsDir = join(stateDir, 'versions');
    const drawingsDir = join(stateDir, 'drawings');
    mkdirSync(versionsDir, { recursive: true });
    mkdirSync(drawingsDir, { recursive: true });
    const versionsIndexPath = join(stateDir, 'versions.json');
    let versions = [];
    if (existsSync(versionsIndexPath)) {
        try {
            versions = JSON.parse(readFileSync(versionsIndexPath, 'utf8'));
        }
        catch {
            versions = [];
        }
    }
    const persistVersions = () => writeFileSync(versionsIndexPath, JSON.stringify(versions, null, 2));
    const agent = new ClaudeCodeAdapter({
        cwd: projectRoot,
        binary: options.claudeBinary,
        permissionMode: skipPermissions ? 'acceptEdits' : (options.permissionMode ?? 'acceptEdits')
    });
    const agentAvailable = agent.isAvailable();
    let overlayBundle = null;
    const app = new Hono();
    app.use('*', cors());
    app.get('/overlay.js', async (c) => {
        if (!overlayBundle)
            overlayBundle = await getOverlayBundle();
        return c.body(overlayBundle, 200, { 'Content-Type': 'text/javascript; charset=utf-8' });
    });
    app.get('/api/design-system', (c) => c.json(designSystem));
    app.get('/api/versions', (c) => c.json(versions));
    app.get('/files/versions/:name', (c) => {
        const name = c.req.param('name');
        if (!/^[\w.-]+$/.test(name))
            return c.text('bad name', 400);
        const p = join(versionsDir, name);
        if (!existsSync(p))
            return c.text('not found', 404);
        return c.body(readFileSync(p), 200, { 'Content-Type': 'image/png' });
    });
    app.get('/files/drawings/:name', (c) => {
        const name = c.req.param('name');
        if (!/^[\w.-]+$/.test(name))
            return c.text('bad name', 400);
        const p = join(drawingsDir, name);
        if (!existsSync(p))
            return c.text('not found', 404);
        return c.body(readFileSync(p), 200, { 'Content-Type': 'image/png' });
    });
    app.get('/api/health', (c) => c.json({ ok: true, agentAvailable, projectRoot, skipPermissions }));
    const server = serve({ fetch: app.fetch, port });
    const wss = new WebSocketServer({ server: server, path: '/ws' });
    const send = (ws, msg) => {
        if (ws.readyState === ws.OPEN)
            ws.send(JSON.stringify(msg));
    };
    const buildPrompt = (msg) => {
        const parts = [];
        const ctx = msg.context;
        if (ctx?.url)
            parts.push(`Page: ${ctx.url}`);
        if (ctx?.selectedElement)
            parts.push(`Selected element: ${ctx.selectedElement}`);
        if (ctx?.audit) {
            const a = ctx.audit;
            const violations = a.violations.map((v) => `- [${v.severity}] ${v.message}${v.suggestion ? ` (${v.suggestion})` : ''}`).join('\n');
            parts.push(`Element audit (<${a.tag}> score ${a.score}/100):\n${violations || '- no violations'}`);
        }
        if (ctx?.pageAudit) {
            const p = ctx.pageAudit;
            parts.push(`Page audit: health ${p.health}/100, token coverage ${p.tokenCoverage}%.\nTop violations:\n` +
                p.violations.slice(0, 8).map((v) => `- [${v.severity}] ${v.message}`).join('\n'));
        }
        if (ctx?.drawingPath) {
            parts.push(`Annotated screenshot saved at: ${join(drawingsDir, ctx.drawingPath.split('/').pop() ?? '')} — read it with your image tools.`);
        }
        if (parts.length === 0)
            return msg.content;
        return `<design-ide-context>\n${parts.join('\n\n')}\n</design-ide-context>\n\n${msg.content}`;
    };
    wss.on('connection', (ws) => {
        send(ws, { type: 'hello', agentAvailable, projectRoot });
        send(ws, { type: 'versions', versions });
        ws.on('message', (raw) => {
            let msg;
            try {
                msg = JSON.parse(raw.toString());
            }
            catch {
                return;
            }
            switch (msg.type) {
                case 'agent-message': {
                    if (!agentAvailable) {
                        send(ws, { type: 'agent-error', message: 'Claude Code CLI not found on PATH. Install it or set claudeBinary.' });
                        return;
                    }
                    agent.send(buildPrompt(msg), {
                        onChunk: (text) => send(ws, { type: 'agent-chunk', content: text }),
                        onDone: (content, sessionId) => send(ws, { type: 'agent-done', content, sessionId }),
                        onError: (message) => send(ws, { type: 'agent-error', message })
                    });
                    break;
                }
                case 'abort-agent':
                    agent.abort();
                    break;
                case 'capture-version': {
                    const id = `v${Date.now()}`;
                    const fileName = `${id}.png`;
                    writeFileSync(join(versionsDir, fileName), dataUrlToPng(msg.screenshot));
                    const version = {
                        id,
                        name: msg.name || `Version ${versions.length + 1}`,
                        timestamp: Date.now(),
                        url: msg.url,
                        screenshotPath: `/files/versions/${fileName}`,
                        note: msg.note
                    };
                    versions.push(version);
                    persistVersions();
                    send(ws, { type: 'version-saved', version });
                    break;
                }
                case 'list-versions':
                    send(ws, { type: 'versions', versions });
                    break;
                case 'drawing-snapshot': {
                    const fileName = `draw-${Date.now()}.png`;
                    writeFileSync(join(drawingsDir, fileName), dataUrlToPng(msg.screenshot));
                    const path = `/files/drawings/${fileName}`;
                    send(ws, { type: 'drawing-saved', path });
                    if (msg.sendToAgent && agentAvailable) {
                        const instruction = msg.note || 'Implement the changes indicated by the annotations in this screenshot.';
                        const prompt = `<design-ide-context>\nPage: ${msg.url ?? 'unknown'}\nAnnotated screenshot saved at: ${join(drawingsDir, fileName)} — read this image first.\n</design-ide-context>\n\n${instruction}`;
                        agent.send(prompt, {
                            onChunk: (text) => send(ws, { type: 'agent-chunk', content: text }),
                            onDone: (content, sessionId) => send(ws, { type: 'agent-done', content, sessionId }),
                            onError: (message) => send(ws, { type: 'agent-error', message })
                        });
                    }
                    break;
                }
                case 'audit-report':
                    // Received for observability; stored in memory only for MVP.
                    break;
            }
        });
    });
    console.log(`[design-ide] daemon on http://localhost:${port} (project: ${projectRoot}, agent: ${agentAvailable ? 'claude' : 'unavailable'})`);
    return {
        port,
        close: () => {
            wss.close();
            server.close();
        }
    };
}
/** Check whether a daemon is already listening on a port. */
export async function daemonAlive(port) {
    try {
        const res = await fetch(`http://localhost:${port}/api/health`, { signal: AbortSignal.timeout(1000) });
        if (!res.ok)
            return false;
        const body = (await res.json());
        return body.ok === true;
    }
    catch {
        return false;
    }
}
//# sourceMappingURL=daemon.js.map