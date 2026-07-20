// Local Design IDE daemon: serves the injected studio, persists sessions and
// evidence, and delegates implementation work to a configured coding agent.
import { createRequire } from 'node:module';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { WebSocketServer } from 'ws';
import { ClaudeCodeAdapter } from './claudeCodeAdapter.js';
import { CodexAdapter } from './codexAdapter.js';
import { DEFAULT_DAEMON_PORT } from './protocol.js';
const DEFAULT_DESIGN_SYSTEM = {
    name: 'Project system',
    version: '1.0.0',
    tokens: {
        'color.accent': { name: 'color.accent', value: '#ef4f32', category: 'color', tier: 'semantic' },
        'color.surface': { name: 'color.surface', value: '#f4f0e8', category: 'color', tier: 'semantic' },
        'space.4': { name: 'space.4', value: '4px', category: 'space', tier: 'primitive' },
        'space.8': { name: 'space.8', value: '8px', category: 'space', tier: 'primitive' },
        'space.12': { name: 'space.12', value: '12px', category: 'space', tier: 'primitive' },
        'space.16': { name: 'space.16', value: '16px', category: 'space', tier: 'primitive' },
        'space.24': { name: 'space.24', value: '24px', category: 'space', tier: 'primitive' },
        'radius.4': { name: 'radius.4', value: '4px', category: 'radius', tier: 'primitive' },
        'radius.8': { name: 'radius.8', value: '8px', category: 'radius', tier: 'primitive' },
        'motion.fast': { name: 'motion.fast', value: '100ms', category: 'motion', tier: 'semantic' },
        'motion.base': { name: 'motion.base', value: '160ms', category: 'motion', tier: 'semantic' },
        'motion.panel': { name: 'motion.panel', value: '240ms', category: 'motion', tier: 'semantic' }
    },
    presets: {},
    enforceRules: {
        banHardcodedColors: true,
        banArbitrarySpacing: true,
        banRandomZIndex: true,
        requireTokenDocumentation: false
    }
};
const SNAPSHOT_EXCLUDES = new Set(['.git', '.design-ide', 'node_modules', 'dist', '.next', 'coverage', '.turbo']);
function packageRoot() {
    let directory = dirname(fileURLToPath(import.meta.url));
    for (let depth = 0; depth < 5; depth += 1) {
        if (existsSync(join(directory, 'package.json')))
            return directory;
        directory = dirname(directory);
    }
    return dirname(fileURLToPath(import.meta.url));
}
function loadDesignSystem(projectRoot, explicit) {
    if (explicit)
        return structuredClone(explicit);
    const configPath = join(projectRoot, 'design-ide.config.json');
    if (existsSync(configPath)) {
        try {
            return JSON.parse(readFileSync(configPath, 'utf8'));
        }
        catch (error) {
            console.warn(`[design-ide] Failed to parse ${configPath}:`, error);
        }
    }
    return structuredClone(DEFAULT_DESIGN_SYSTEM);
}
async function getOverlayBundle() {
    const root = packageRoot();
    const prebuilt = join(root, 'dist', 'overlay.js');
    const srcEntry = join(root, 'src', 'overlay', 'entry.tsx');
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
    throw new Error('Overlay bundle not found. Run npm run build.');
}
function createAgent(options, projectRoot) {
    const provider = options.agentProvider ?? 'codex';
    if (provider === 'none')
        return null;
    if (provider === 'claude') {
        return new ClaudeCodeAdapter({
            cwd: projectRoot,
            binary: options.claudeBinary,
            permissionMode: options.skipPermissions ? 'acceptEdits' : (options.permissionMode ?? 'acceptEdits')
        });
    }
    return new CodexAdapter({
        cwd: projectRoot,
        binary: options.codexBinary,
        model: options.codexModel,
        sandbox: options.skipPermissions ? 'danger-full-access' : 'workspace-write'
    });
}
const MAX_SCREENSHOT_BYTES = 20 * 1024 * 1024;
function dataUrlToPng(dataUrl) {
    if (!/^data:image\/png;base64,[a-z0-9+/=]+$/i.test(dataUrl))
        throw new Error('Expected a PNG data URL');
    const result = Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64');
    if (!result.length || result.length > MAX_SCREENSHOT_BYTES)
        throw new Error('Screenshot is empty or exceeds 20 MB');
    return result;
}
function normalizeOrigin(origin) {
    try {
        return new URL(origin).origin;
    }
    catch {
        return null;
    }
}
export function copyWorkspace(from, to) {
    mkdirSync(to, { recursive: true });
    for (const entry of readdirSync(from, { withFileTypes: true })) {
        if (SNAPSHOT_EXCLUDES.has(entry.name))
            continue;
        const sourcePath = join(from, entry.name);
        cpSync(sourcePath, join(to, entry.name), {
            recursive: true,
            dereference: false,
            filter: (source) => !relative(from, source).split(/[\\/]/).some((segment) => SNAPSHOT_EXCLUDES.has(segment))
        });
    }
}
export async function startDaemon(options = {}) {
    const port = options.port ?? DEFAULT_DAEMON_PORT;
    const projectRoot = resolve(options.projectRoot ?? process.cwd());
    const projectName = basename(projectRoot);
    const allowedOrigins = new Set((options.allowedOrigins ?? ['http://127.0.0.1:5173', 'http://localhost:5173']).map(normalizeOrigin).filter((origin) => Boolean(origin)));
    const isAllowedOrigin = (origin) => {
        if (!origin)
            return false;
        const normalized = normalizeOrigin(origin);
        return normalized !== null && allowedOrigins.has(normalized);
    };
    const stateDir = join(projectRoot, '.design-ide');
    const versionsDir = join(stateDir, 'versions');
    const drawingsDir = join(stateDir, 'drawings');
    const workspaceDir = join(stateDir, 'workspaces');
    const designSystemPath = join(projectRoot, 'design-ide.config.json');
    const versionsIndexPath = join(stateDir, 'versions.json');
    const sessionPath = join(stateDir, 'session.json');
    const briefPath = join(stateDir, 'brief.json');
    mkdirSync(versionsDir, { recursive: true });
    mkdirSync(drawingsDir, { recursive: true });
    mkdirSync(workspaceDir, { recursive: true });
    let designSystem = loadDesignSystem(projectRoot, options.designSystem);
    let versions = [];
    let messages = [];
    let brief = {
        id: `brief-${Date.now()}`,
        objective: '',
        audience: '',
        direction: '',
        tension: '',
        forbidden: '',
        acceptanceCriteria: [],
        fixtureIds: [],
        status: 'draft',
        updatedAt: Date.now()
    };
    try {
        if (existsSync(versionsIndexPath))
            versions = JSON.parse(readFileSync(versionsIndexPath, 'utf8'));
        if (existsSync(sessionPath))
            messages = JSON.parse(readFileSync(sessionPath, 'utf8'));
        if (existsSync(briefPath))
            brief = JSON.parse(readFileSync(briefPath, 'utf8'));
    }
    catch {
        // Corrupt local state should not prevent the studio from starting.
    }
    const persistVersions = () => writeFileSync(versionsIndexPath, JSON.stringify(versions, null, 2));
    const persistMessages = () => writeFileSync(sessionPath, JSON.stringify(messages, null, 2));
    const persistBrief = () => writeFileSync(briefPath, `${JSON.stringify(brief, null, 2)}\n`);
    const persistDesignSystem = () => writeFileSync(designSystemPath, `${JSON.stringify(designSystem, null, 2)}\n`);
    const promoteDesignContract = (version) => {
        const approvedBrief = version.evidence?.brief ?? brief;
        const designPath = join(projectRoot, 'DESIGN.md');
        const start = '<!-- design-ide:approved start -->';
        const end = '<!-- design-ide:approved end -->';
        const tokenRows = Object.values(designSystem.tokens).map((token) => `| \`${token.name}\` | \`${token.value}\` | ${token.category} |`).join('\n');
        const block = `${start}\n## Approved Design IDE contract\n\nApproved from **${version.name}** on ${new Date().toISOString()}.\n\n### Brief\n\n- Objective: ${approvedBrief.objective || 'Unspecified'}\n- Audience: ${approvedBrief.audience || 'Unspecified'}\n- Direction: ${approvedBrief.direction || 'Unspecified'}\n- Product tension: ${approvedBrief.tension || 'Unspecified'}\n- Forbidden clichés: ${approvedBrief.forbidden || 'None recorded'}\n\n### Acceptance criteria\n\n${approvedBrief.acceptanceCriteria.map((criterion) => `- ${criterion}`).join('\n') || '- None recorded'}\n\n### Tokens\n\n| Token | Value | Category |\n| --- | --- | --- |\n${tokenRows}\n\n### Evidence\n\n- Version: \`${version.id}\`\n- Brief: \`${approvedBrief.id}\`\n- Page: ${version.url}\n- DOM: ${version.evidence?.selectedElement ?? 'whole page'}\n- Thread messages: ${version.evidence?.messageCount ?? messages.length}\n${end}`;
        const current = existsSync(designPath) ? readFileSync(designPath, 'utf8') : '# Design\n';
        const pattern = new RegExp(`${start}[\\s\\S]*?${end}`);
        const next = pattern.test(current) ? current.replace(pattern, block) : `${current.trimEnd()}\n\n${block}\n`;
        writeFileSync(designPath, next);
    };
    const agent = createAgent(options, projectRoot);
    const agentProvider = agent?.provider ?? 'none';
    const agentAvailable = agent?.isAvailable() ?? false;
    let overlayBundle = null;
    let lastAudit;
    const app = new Hono();
    app.use('*', async (context, next) => {
        const origin = context.req.header('origin');
        if (origin && !isAllowedOrigin(origin))
            return context.text('forbidden origin', 403);
        if (origin) {
            context.header('Access-Control-Allow-Origin', origin);
            context.header('Vary', 'Origin');
        }
        if (context.req.method === 'OPTIONS') {
            context.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
            return context.body(null, 204);
        }
        await next();
    });
    app.get('/overlay.js', async (context) => {
        if (!overlayBundle)
            overlayBundle = await getOverlayBundle();
        return context.body(overlayBundle, 200, { 'Content-Type': 'text/javascript; charset=utf-8' });
    });
    app.get('/api/design-system', (context) => context.json(designSystem));
    app.get('/api/versions', (context) => context.json(versions));
    app.get('/api/health', (context) => context.json({ ok: true, agentAvailable, agentProvider, projectRoot, projectName, allowedOrigins: [...allowedOrigins], skipPermissions: options.skipPermissions ?? false }));
    app.get('/files/versions/:name', (context) => {
        const name = context.req.param('name');
        if (!/^[\w.-]+$/.test(name))
            return context.text('bad name', 400);
        const path = join(versionsDir, name);
        if (!existsSync(path))
            return context.text('not found', 404);
        return context.body(readFileSync(path), 200, { 'Content-Type': 'image/png' });
    });
    app.get('/files/drawings/:name', (context) => {
        const name = context.req.param('name');
        if (!/^[\w.-]+$/.test(name))
            return context.text('bad name', 400);
        const path = join(drawingsDir, name);
        if (!existsSync(path))
            return context.text('not found', 404);
        return context.body(readFileSync(path), 200, { 'Content-Type': 'image/png' });
    });
    const server = serve({ fetch: app.fetch, port, hostname: '127.0.0.1' });
    const webSockets = new WebSocketServer({
        server: server,
        path: '/ws',
        verifyClient: ({ origin }) => isAllowedOrigin(origin)
    });
    const send = (socket, message) => {
        if (socket.readyState === socket.OPEN)
            socket.send(JSON.stringify(message));
    };
    const broadcast = (message) => {
        for (const socket of webSockets.clients)
            send(socket, message);
    };
    const addMessage = (role, content, status = 'complete', artifacts) => {
        const message = { id: `m${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, role, content, timestamp: Date.now(), status, artifacts };
        messages.push(message);
        persistMessages();
        return message;
    };
    const buildPrompt = (message) => {
        const context = [];
        if (message.context?.url)
            context.push(`Page: ${message.context.url}`);
        if (message.context?.selectedElement)
            context.push(`Selected element: ${message.context.selectedElement}`);
        if (message.context?.audit) {
            const audit = message.context.audit;
            context.push(`Element audit (<${audit.tag}> score ${audit.score}/100):\n${audit.violations.map((violation) => `- [${violation.severity}] ${violation.message}`).join('\n') || '- clean'}`);
        }
        if (message.context?.pageAudit) {
            const audit = message.context.pageAudit;
            context.push(`Page audit: health ${audit.health}/100; token coverage ${audit.tokenCoverage}%.\n${audit.violations.slice(0, 8).map((violation) => `- [${violation.severity}] ${violation.message}`).join('\n')}`);
        }
        if (message.context?.drawingPath)
            context.push(`Annotated screenshot: ${join(drawingsDir, basename(message.context.drawingPath))}`);
        if (brief.objective || brief.direction || brief.acceptanceCriteria.length) {
            context.push(`Design brief (${brief.status}):\nObjective: ${brief.objective || 'unspecified'}\nAudience: ${brief.audience || 'unspecified'}\nDirection: ${brief.direction || 'unspecified'}\nProduct tension: ${brief.tension || 'unspecified'}\nForbidden clichés: ${brief.forbidden || 'none recorded'}\nAcceptance criteria:\n${brief.acceptanceCriteria.map((criterion) => `- ${criterion}`).join('\n') || '- none recorded'}`);
        }
        return context.length ? `<design-ide-context>\n${context.join('\n\n')}\n</design-ide-context>\n\n${message.content}` : message.content;
    };
    webSockets.on('connection', (socket) => {
        send(socket, { type: 'hello', agentAvailable, agentProvider, projectRoot, projectName });
        send(socket, { type: 'versions', versions });
        send(socket, { type: 'session', messages });
        send(socket, { type: 'brief', brief });
        socket.on('message', (raw) => {
            let message;
            try {
                message = JSON.parse(raw.toString());
            }
            catch {
                return;
            }
            switch (message.type) {
                case 'agent-message': {
                    const artifacts = [];
                    if (brief.objective || brief.direction || brief.acceptanceCriteria.length)
                        artifacts.push({ kind: 'brief', label: `brief · ${brief.status}`, detail: brief.objective || undefined });
                    if (message.context?.selectedElement)
                        artifacts.push({ kind: 'dom', label: 'selected DOM', detail: message.context.selectedElement });
                    else if (message.context?.url)
                        artifacts.push({ kind: 'page', label: 'live page', detail: message.context.url });
                    if (message.context?.audit || message.context?.pageAudit)
                        artifacts.push({ kind: 'audit', label: message.context.pageAudit ? `audit · ${message.context.pageAudit.health}/100` : `element audit · ${message.context.audit?.score}/100` });
                    if (message.context?.drawingPath)
                        artifacts.push({ kind: 'drawing', label: 'annotation', path: message.context.drawingPath });
                    addMessage('user', message.content, 'complete', artifacts);
                    if (!agent || !agentAvailable) {
                        const detail = `${agentProvider === 'none' ? 'No agent configured' : `${agentProvider} CLI not found`}. Start with --agent claude|codex.`;
                        addMessage('system', detail, 'error');
                        send(socket, { type: 'agent-error', message: detail });
                        return;
                    }
                    let assistant = '';
                    agent.send(buildPrompt(message), {
                        onChunk: (text) => {
                            assistant += text;
                            broadcast({ type: 'agent-chunk', content: text });
                        },
                        onDone: (content, sessionId) => {
                            addMessage('assistant', content || assistant, 'complete', [{ kind: 'response', label: `${agentProvider} response`, detail: sessionId }]);
                            broadcast({ type: 'agent-done', content: content || assistant, sessionId });
                        },
                        onError: (error) => {
                            addMessage('system', error, 'error');
                            broadcast({ type: 'agent-error', message: error });
                        }
                    });
                    break;
                }
                case 'abort-agent':
                    agent?.abort();
                    break;
                case 'clear-session':
                    messages = [];
                    persistMessages();
                    broadcast({ type: 'session-cleared' });
                    break;
                case 'token-update': {
                    const token = designSystem.tokens[message.name];
                    if (!token || typeof message.value !== 'string' || message.value.length > 500)
                        return;
                    designSystem = { ...designSystem, version: `${designSystem.version.split('+')[0]}+${Date.now()}`, tokens: { ...designSystem.tokens, [message.name]: { ...token, value: message.value } } };
                    persistDesignSystem();
                    broadcast({ type: 'token-updated', name: message.name, value: message.value });
                    break;
                }
                case 'capture-version': {
                    const id = `v${Date.now()}`;
                    const fileName = `${id}.png`;
                    try {
                        writeFileSync(join(versionsDir, fileName), dataUrlToPng(message.screenshot));
                    }
                    catch (error) {
                        send(socket, { type: 'agent-error', message: error instanceof Error ? error.message : 'Invalid screenshot' });
                        break;
                    }
                    let workspaceCaptured = false;
                    try {
                        copyWorkspace(projectRoot, join(workspaceDir, id));
                        workspaceCaptured = true;
                    }
                    catch (error) {
                        console.warn('[design-ide] workspace snapshot failed:', error);
                    }
                    const version = {
                        id,
                        name: message.name || `Iteration ${versions.length + 1}`,
                        timestamp: Date.now(),
                        url: message.url,
                        screenshotPath: `/files/versions/${fileName}`,
                        note: message.note,
                        status: 'draft',
                        workspaceCaptured,
                        audit: message.audit ?? lastAudit,
                        parentVersionId: versions.at(-1)?.id,
                        evidence: {
                            selectedElement: message.context?.selectedElement,
                            drawingPath: message.context?.drawingPath,
                            briefId: brief.id,
                            brief: structuredClone(brief),
                            messageCount: messages.length
                        }
                    };
                    versions.push(version);
                    persistVersions();
                    broadcast({ type: 'version-saved', version });
                    break;
                }
                case 'list-versions':
                    send(socket, { type: 'versions', versions });
                    break;
                case 'update-version': {
                    const index = versions.findIndex((version) => version.id === message.id);
                    if (index === -1)
                        return;
                    versions[index] = { ...versions[index], ...(message.status ? { status: message.status } : {}), ...(message.name ? { name: message.name } : {}), ...(message.note !== undefined ? { note: message.note } : {}) };
                    persistVersions();
                    broadcast({ type: 'version-updated', version: versions[index] });
                    break;
                }
                case 'delete-version': {
                    const version = versions.find((candidate) => candidate.id === message.id);
                    if (!version)
                        return;
                    rmSync(join(versionsDir, basename(version.screenshotPath)), { force: true });
                    rmSync(join(workspaceDir, version.id), { recursive: true, force: true });
                    versions = versions.filter((candidate) => candidate.id !== message.id);
                    persistVersions();
                    broadcast({ type: 'version-deleted', id: message.id });
                    break;
                }
                case 'restore-version': {
                    const version = versions.find((candidate) => candidate.id === message.id);
                    const snapshot = join(workspaceDir, message.id);
                    if (!version?.workspaceCaptured || !existsSync(snapshot))
                        return;
                    const rescueId = `rescue-${Date.now()}`;
                    copyWorkspace(projectRoot, join(workspaceDir, rescueId));
                    copyWorkspace(snapshot, projectRoot);
                    broadcast({ type: 'version-restored', id: message.id });
                    break;
                }
                case 'promote-version': {
                    const index = versions.findIndex((candidate) => candidate.id === message.id);
                    if (index === -1)
                        return;
                    versions[index] = { ...versions[index], status: 'approved' };
                    promoteDesignContract(versions[index]);
                    persistVersions();
                    broadcast({ type: 'version-updated', version: versions[index] });
                    break;
                }
                case 'drawing-snapshot': {
                    const fileName = `draw-${Date.now()}.png`;
                    try {
                        writeFileSync(join(drawingsDir, fileName), dataUrlToPng(message.screenshot));
                    }
                    catch (error) {
                        send(socket, { type: 'agent-error', message: error instanceof Error ? error.message : 'Invalid screenshot' });
                        break;
                    }
                    const path = `/files/drawings/${fileName}`;
                    send(socket, { type: 'drawing-saved', path });
                    if (message.sendToAgent) {
                        const content = message.note || 'Implement the changes indicated by the annotations.';
                        addMessage('user', `[annotated screenshot] ${content}`);
                        if (agent && agentAvailable) {
                            agent.send(`<design-ide-context>\nPage: ${message.url ?? 'unknown'}\nAnnotated screenshot: ${join(drawingsDir, fileName)}\n</design-ide-context>\n\n${content}`, {
                                onChunk: (text) => broadcast({ type: 'agent-chunk', content: text }),
                                onDone: (content, sessionId) => {
                                    addMessage('assistant', content);
                                    broadcast({ type: 'agent-done', content, sessionId });
                                },
                                onError: (error) => broadcast({ type: 'agent-error', message: error })
                            });
                        }
                    }
                    break;
                }
                case 'brief-update': {
                    if (!message.brief || typeof message.brief.objective !== 'string') {
                        send(socket, { type: 'agent-error', message: 'Invalid design brief' });
                        break;
                    }
                    const incoming = message.brief;
                    const text = (value, fallback = '') => typeof value === 'string' ? value.slice(0, 10000) : fallback;
                    brief = {
                        id: text(incoming.id, brief.id) || brief.id,
                        objective: text(incoming.objective),
                        audience: text(incoming.audience),
                        direction: text(incoming.direction),
                        tension: text(incoming.tension),
                        forbidden: text(incoming.forbidden),
                        acceptanceCriteria: Array.isArray(incoming.acceptanceCriteria)
                            ? incoming.acceptanceCriteria.filter((criterion) => typeof criterion === 'string').map((criterion) => criterion.slice(0, 2000)).slice(0, 20)
                            : [],
                        fixtureIds: Array.isArray(incoming.fixtureIds)
                            ? incoming.fixtureIds.filter((id) => typeof id === 'string').map((id) => id.slice(0, 500)).slice(0, 50)
                            : [],
                        status: incoming.status === 'locked' ? 'locked' : 'draft',
                        updatedAt: Date.now()
                    };
                    persistBrief();
                    broadcast({ type: 'brief', brief });
                    break;
                }
                case 'audit-report':
                    lastAudit = { health: message.result.health, tokenCoverage: message.result.tokenCoverage };
                    break;
            }
        });
    });
    console.log(`[design-ide] daemon on http://127.0.0.1:${port} (project: ${projectRoot}, agent: ${agentAvailable ? agentProvider : 'unavailable'})`);
    return {
        port,
        close: async () => {
            agent?.abort();
            for (const client of webSockets.clients)
                client.terminate();
            await Promise.all([
                new Promise((resolveClose) => webSockets.close(() => resolveClose())),
                new Promise((resolveClose) => server.close(() => resolveClose()))
            ]);
        }
    };
}
export async function daemonHealth(port) {
    try {
        const response = await fetch(`http://127.0.0.1:${port}/api/health`, { signal: AbortSignal.timeout(1000) });
        if (!response.ok)
            return null;
        const result = (await response.json());
        return result.ok && result.projectRoot ? result : null;
    }
    catch {
        return null;
    }
}
export async function daemonAlive(port) {
    return (await daemonHealth(port)) !== null;
}
//# sourceMappingURL=daemon.js.map