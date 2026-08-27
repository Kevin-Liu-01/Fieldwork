import { createServer } from 'node:net';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import WebSocket from 'ws';
import { copyWorkspace, startDaemon, type Daemon } from './daemon.js';
import type { DesignBrief, ServerMessage } from './protocol.js';

async function availablePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') return reject(new Error('No TCP port assigned'));
      server.close(() => resolve(address.port));
    });
  });
}

function nextMessage<T extends ServerMessage['type']>(socket: WebSocket, type: T): Promise<Extract<ServerMessage, { type: T }>> {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error(`Timed out waiting for ${type}`)), 2_000);
    const handler = (raw: WebSocket.RawData) => {
      const message = JSON.parse(raw.toString()) as ServerMessage;
      if (message.type !== type) return;
      clearTimeout(timeout);
      socket.off('message', handler);
      resolve(message as Extract<ServerMessage, { type: T }>);
    };
    socket.on('message', handler);
  });
}

describe('daemon', () => {
  let daemon: Daemon | undefined;
  let root: string | undefined;

  afterEach(async () => {
    await daemon?.close();
    if (root) rmSync(root, { recursive: true, force: true });
    daemon = undefined;
    root = undefined;
  });

  it('reports configured provider state without requiring an agent binary', async () => {
    root = mkdtempSync(join(tmpdir(), 'fieldwork-test-'));
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none' });

    const health = await fetch(`http://127.0.0.1:${port}/api/health`).then((response) => response.json()) as any;
    const config = await fetch(`http://127.0.0.1:${port}/api/design-system`).then((response) => response.json()) as any;
    const rejectedOrigin = await fetch(`http://127.0.0.1:${port}/api/health`, { headers: { Origin: 'https://malicious.example' } });
    const acceptedOrigin = await fetch(`http://127.0.0.1:${port}/api/health`, { headers: { Origin: 'http://127.0.0.1:5173' } });

    expect(health).toMatchObject({
      ok: true,
      agentProvider: 'none',
      agentAvailable: false,
      agents: [
        { provider: 'codex', label: 'Codex', active: false },
        { provider: 'claude', label: 'Claude Code', active: false }
      ],
      allowedOrigins: ['http://127.0.0.1:5173', 'http://localhost:5173']
    });
    expect(config.tokens['color.accent'].value).toBe('#ef4f32');
    expect(config.tokens['motion.fast'].value).toBe('100ms');
    expect(rejectedOrigin.status).toBe(403);
    expect(acceptedOrigin.headers.get('access-control-allow-origin')).toBe('http://127.0.0.1:5173');
  });

  it('persists runtime agent settings and tags streamed conversations by provider', async () => {
    root = mkdtempSync(join(tmpdir(), 'fieldwork-agents-'));
    const fakeCodex = join(root, 'fake-codex.mjs');
    writeFileSync(fakeCodex, `#!/usr/bin/env node
import { writeFileSync } from 'node:fs';
writeFileSync('agent-args.json', JSON.stringify(process.argv.slice(2)));
if (!process.argv.includes('--version')) {
  console.log(JSON.stringify({ type: 'thread.started', thread_id: '00000000-0000-4000-8000-000000000001' }));
  console.log(JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: 'Applied the localhost fix.' } }));
}
`);
    chmodSync(fakeCodex, 0o755);
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'codex', codexBinary: fakeCodex, claudeBinary: join(root, 'missing-claude') });
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:5173' });
    await new Promise<void>((resolve, reject) => { socket.once('open', resolve); socket.once('error', reject); });

    const configured = nextMessage(socket, 'agents-configured');
    socket.send(JSON.stringify({
      type: 'configure-agents',
      agents: [
        { provider: 'codex', active: true, model: 'gpt-5.6-terra', effort: 'xhigh' },
        { provider: 'claude', active: false, model: 'default', effort: 'high' }
      ]
    }));
    expect((await configured).agents.find((agent) => agent.provider === 'codex')).toMatchObject({ active: true, model: 'gpt-5.6-terra', effort: 'xhigh' });

    const chunk = nextMessage(socket, 'agent-chunk');
    const done = nextMessage(socket, 'agent-done');
    socket.send(JSON.stringify({ type: 'agent-message', content: 'Fix the hero.', providers: ['codex'], context: { url: 'http://127.0.0.1:5173' } }));
    expect(await chunk).toMatchObject({ provider: 'codex', content: 'Applied the localhost fix.' });
    const completed = await done;
    expect(completed.provider).toBe('codex');
    expect(completed.messageId).toMatch(/^agent-codex-/);
    socket.close();

    const args = JSON.parse(readFileSync(join(root, 'agent-args.json'), 'utf8')) as string[];
    expect(args).toContain('gpt-5.6-terra');
    expect(args).toContain('model_reasoning_effort="xhigh"');
    expect(JSON.parse(readFileSync(join(root, '.fieldwork', 'agents.json'), 'utf8')).codex).toMatchObject({ active: true, model: 'gpt-5.6-terra', effort: 'xhigh' });
    expect(JSON.parse(readFileSync(join(root, '.fieldwork', 'session.json'), 'utf8')).at(-1)).toMatchObject({ role: 'assistant', provider: 'codex', model: 'gpt-5.6-terra', effort: 'xhigh' });
  });

  it('fans one visual instruction into separate Codex and Claude Code conversations', async () => {
    root = mkdtempSync(join(tmpdir(), 'fieldwork-fanout-'));
    const fakeCodex = join(root, 'fake-codex.mjs');
    const fakeClaude = join(root, 'fake-claude.mjs');
    writeFileSync(fakeCodex, `#!/usr/bin/env node
if (!process.argv.includes('--version')) {
  console.log(JSON.stringify({ type: 'thread.started', thread_id: '00000000-0000-4000-8000-000000000003' }));
  console.log(JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: 'Codex visual fix.' } }));
}
`);
    writeFileSync(fakeClaude, `#!/usr/bin/env node
if (!process.argv.includes('--version')) {
  console.log(JSON.stringify({ type: 'result', result: 'Claude visual fix.', session_id: '00000000-0000-4000-8000-000000000004' }));
}
`);
    chmodSync(fakeCodex, 0o755);
    chmodSync(fakeClaude, 0o755);
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none', codexBinary: fakeCodex, claudeBinary: fakeClaude });
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:5173' });
    await new Promise<void>((resolve, reject) => { socket.once('open', resolve); socket.once('error', reject); });

    const configured = nextMessage(socket, 'agents-configured');
    socket.send(JSON.stringify({
      type: 'configure-agents',
      agents: [
        { provider: 'codex', active: true, model: 'default', effort: 'high' },
        { provider: 'claude', active: true, model: 'sonnet', effort: 'medium' }
      ]
    }));
    await configured;

    const completions = new Promise<Array<Extract<ServerMessage, { type: 'agent-done' }>>>((resolve, reject) => {
      const messages: Array<Extract<ServerMessage, { type: 'agent-done' }>> = [];
      const timeout = setTimeout(() => reject(new Error('Timed out waiting for both providers')), 3_000);
      socket.on('message', (raw) => {
        const message = JSON.parse(raw.toString()) as ServerMessage;
        if (message.type !== 'agent-done') return;
        messages.push(message);
        if (messages.length === 2) {
          clearTimeout(timeout);
          resolve(messages);
        }
      });
    });
    socket.send(JSON.stringify({ type: 'agent-message', content: 'Fix the selected card.', providers: ['codex', 'claude'], context: { selectedElement: '.card' } }));

    const done = await completions;
    expect(new Set(done.map((message) => message.provider))).toEqual(new Set(['codex', 'claude']));
    expect(done.find((message) => message.provider === 'codex')?.content).toBe('Codex visual fix.');
    expect(done.find((message) => message.provider === 'claude')?.content).toBe('Claude visual fix.');
    const session = JSON.parse(readFileSync(join(root, '.fieldwork', 'session.json'), 'utf8')) as Array<{ role: string; provider?: string }>;
    expect(session.filter((message) => message.role === 'assistant').map((message) => message.provider).sort()).toEqual(['claude', 'codex']);
    socket.close();
  });

  it('migrates legacy local state into the Fieldwork directory', async () => {
    root = mkdtempSync(join(tmpdir(), 'fieldwork-migration-'));
    mkdirSync(join(root, '.design-ide'));
    writeFileSync(join(root, '.design-ide', 'session.json'), '[]');
    const port = await availablePort();

    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none' });

    expect(existsSync(join(root, '.fieldwork', 'session.json'))).toBe(true);
  });

  it('rejects websocket clients from non-loopback web origins', async () => {
    root = mkdtempSync(join(tmpdir(), 'fieldwork-origin-'));
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none' });

    const status = await new Promise<number>((resolve, reject) => {
      const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:4173' });
      socket.once('open', () => reject(new Error('Unexpected websocket connection')));
      socket.once('unexpected-response', (_request, response) => resolve(response.statusCode ?? 0));
      socket.once('error', () => undefined);
    });

    expect(status).toBe(401);
  });

  it('promotes the immutable brief captured with a version', async () => {
    root = mkdtempSync(join(tmpdir(), 'fieldwork-brief-'));
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none' });
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:5173' });
    const initialBrief = nextMessage(socket, 'brief');
    await new Promise<void>((resolve, reject) => { socket.once('open', resolve); socket.once('error', reject); });
    await initialBrief;

    const partialBriefResponse = nextMessage(socket, 'brief');
    socket.send(JSON.stringify({ type: 'brief-update', brief: { objective: 'Partial but valid brief' } }));
    expect((await partialBriefResponse).brief).toMatchObject({
      objective: 'Partial but valid brief',
      acceptanceCriteria: [],
      fixtureIds: [],
      capabilityIds: [],
      status: 'draft'
    });

    const briefA: DesignBrief = { id: 'brief-a', objective: 'Preserve brief A', audience: 'operators', direction: 'precise', tension: 'dense yet calm', forbidden: 'generic cards', acceptanceCriteria: ['Proof stays linked'], fixtureIds: [], capabilityIds: ['design-review'], status: 'locked', updatedAt: 1 };
    const briefAResponse = nextMessage(socket, 'brief');
    socket.send(JSON.stringify({ type: 'brief-update', brief: briefA }));
    await briefAResponse;

    const invalidCaptureResponse = nextMessage(socket, 'agent-error');
    socket.send(JSON.stringify({ type: 'capture-version', name: 'Invalid', url: 'http://127.0.0.1:5173', screenshot: 'not-a-png' }));
    expect((await invalidCaptureResponse).message).toContain('PNG data URL');

    const versionResponse = nextMessage(socket, 'version-saved');
    socket.send(JSON.stringify({ type: 'capture-version', name: 'Brief A iteration', url: 'http://127.0.0.1:5173', screenshot: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9WlDKT8AAAAASUVORK5CYII=' }));
    const version = (await versionResponse).version;

    const briefBResponse = nextMessage(socket, 'brief');
    socket.send(JSON.stringify({ type: 'brief-update', brief: { ...briefA, objective: 'New brief B', updatedAt: 2 } }));
    await briefBResponse;

    const promotedResponse = nextMessage(socket, 'version-updated');
    socket.send(JSON.stringify({ type: 'promote-version', id: version.id }));
    await promotedResponse;
    socket.close();

    const contract = readFileSync(join(root, 'DESIGN.md'), 'utf8');
    expect(contract).toContain('Approved Fieldwork contract');
    expect(contract).toContain('Preserve brief A');
    expect(contract).toContain('Design Review');
    expect(contract).not.toContain('New brief B');
  });

  it('persists visual-context artifacts with conversation messages', async () => {
    root = mkdtempSync(join(tmpdir(), 'fieldwork-artifacts-'));
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none' });
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:5173' });
    await new Promise<void>((resolve, reject) => { socket.once('open', resolve); socket.once('error', reject); });

    const errorResponse = nextMessage(socket, 'agent-error');
    socket.send(JSON.stringify({
      type: 'agent-message',
      content: 'Use the selected hero as evidence.',
      context: {
        url: 'http://127.0.0.1:5173',
        selectedElement: 'main > .hero',
        pageAudit: { health: 82, tokenCoverage: 91, violations: [] },
        drawingPath: '/files/drawings/hero.png'
      }
    }));
    await errorResponse;
    socket.close();

    const restoredSocket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:5173' });
    const restoredSession = nextMessage(restoredSocket, 'session');
    await new Promise<void>((resolve, reject) => { restoredSocket.once('open', resolve); restoredSocket.once('error', reject); });
    const session = await restoredSession;
    restoredSocket.close();

    expect(session.messages[0]).toMatchObject({
      role: 'user',
      artifacts: [
        { kind: 'dom', label: 'selected DOM', detail: 'main > .hero' },
        { kind: 'audit', label: 'audit · 82/100' },
        { kind: 'drawing', label: 'annotation', path: '/files/drawings/hero.png' }
      ]
    });
  });

  it('snapshots a project into its local state directory without recursing', () => {
    root = mkdtempSync(join(tmpdir(), 'fieldwork-snapshot-'));
    writeFileSync(join(root, 'index.html'), '<main>specimen</main>');
    mkdirSync(join(root, 'src'));
    writeFileSync(join(root, 'src', 'app.ts'), 'export const ready = true;');
    mkdirSync(join(root, 'node_modules'));
    writeFileSync(join(root, 'node_modules', 'ignored.js'), 'ignored');

    const destination = join(root, '.fieldwork', 'workspaces', 'v1');
    copyWorkspace(root, destination);

    expect(existsSync(join(destination, 'index.html'))).toBe(true);
    expect(existsSync(join(destination, 'src', 'app.ts'))).toBe(true);
    expect(existsSync(join(destination, 'node_modules'))).toBe(false);
    expect(existsSync(join(destination, '.fieldwork'))).toBe(false);
  });
});
