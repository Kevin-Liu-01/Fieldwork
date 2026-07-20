import { createServer } from 'node:net';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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
    root = mkdtempSync(join(tmpdir(), 'design-ide-test-'));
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
      allowedOrigins: ['http://127.0.0.1:5173', 'http://localhost:5173']
    });
    expect(config.tokens['color.accent'].value).toBe('#ef4f32');
    expect(config.tokens['motion.fast'].value).toBe('100ms');
    expect(rejectedOrigin.status).toBe(403);
    expect(acceptedOrigin.headers.get('access-control-allow-origin')).toBe('http://127.0.0.1:5173');
  });

  it('rejects websocket clients from non-loopback web origins', async () => {
    root = mkdtempSync(join(tmpdir(), 'design-ide-origin-'));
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
    root = mkdtempSync(join(tmpdir(), 'design-ide-brief-'));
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
      status: 'draft'
    });

    const briefA: DesignBrief = { id: 'brief-a', objective: 'Preserve brief A', audience: 'operators', direction: 'precise', tension: 'dense yet calm', forbidden: 'generic cards', acceptanceCriteria: ['Proof stays linked'], fixtureIds: [], status: 'locked', updatedAt: 1 };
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
    expect(contract).toContain('Preserve brief A');
    expect(contract).not.toContain('New brief B');
  });

  it('persists visual-context artifacts with conversation messages', async () => {
    root = mkdtempSync(join(tmpdir(), 'design-ide-artifacts-'));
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
    root = mkdtempSync(join(tmpdir(), 'design-ide-snapshot-'));
    writeFileSync(join(root, 'index.html'), '<main>specimen</main>');
    mkdirSync(join(root, 'src'));
    writeFileSync(join(root, 'src', 'app.ts'), 'export const ready = true;');
    mkdirSync(join(root, 'node_modules'));
    writeFileSync(join(root, 'node_modules', 'ignored.js'), 'ignored');

    const destination = join(root, '.design-ide', 'workspaces', 'v1');
    copyWorkspace(root, destination);

    expect(existsSync(join(destination, 'index.html'))).toBe(true);
    expect(existsSync(join(destination, 'src', 'app.ts'))).toBe(true);
    expect(existsSync(join(destination, 'node_modules'))).toBe(false);
    expect(existsSync(join(destination, '.design-ide'))).toBe(false);
  });
});
