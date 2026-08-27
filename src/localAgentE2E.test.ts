import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer as createNetServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { createServer as createViteServer, type ViteDevServer } from 'vite';
import WebSocket from 'ws';

import type { ServerMessage } from './protocol.js';
import { fieldwork } from './vite-plugin.js';

async function availablePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createNetServer();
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
    const timeout = setTimeout(() => reject(new Error(`Timed out waiting for ${type}`)), 5_000);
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

describe('local agent to localhost pipeline', () => {
  let root: string | undefined;
  let server: ViteDevServer | undefined;
  let socket: WebSocket | undefined;

  afterEach(async () => {
    socket?.close();
    await server?.close();
    if (root) rmSync(root, { recursive: true, force: true });
  });

  it('injects the dock, runs a local coding agent, and serves its source edit immediately', async () => {
    root = mkdtempSync(join(tmpdir(), 'fieldwork-local-e2e-'));
    const fakeCodex = join(root, 'fake-codex.mjs');
    writeFileSync(join(root, 'index.html'), '<main><h1>ORIGINAL_LOCALHOST_COPY</h1></main>');
    writeFileSync(fakeCodex, `#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
if (!process.argv.includes('--version')) {
  const path = 'index.html';
  writeFileSync(path, readFileSync(path, 'utf8').replace('ORIGINAL_LOCALHOST_COPY', 'AGENT_EDIT_VISIBLE'));
  console.log(JSON.stringify({ type: 'thread.started', thread_id: '00000000-0000-4000-8000-000000000002' }));
  console.log(JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: 'Updated the localhost heading.' } }));
}
`);
    chmodSync(fakeCodex, 0o755);

    const appPort = await availablePort();
    const daemonPort = await availablePort();
    const origin = `http://127.0.0.1:${appPort}`;
    server = await createViteServer({
      root,
      logLevel: 'silent',
      server: { host: '127.0.0.1', port: appPort, strictPort: true },
      plugins: [fieldwork({ port: daemonPort, agentProvider: 'codex', codexBinary: fakeCodex, claudeBinary: join(root, 'missing-claude') })]
    });
    await server.listen();

    const initialHtml = await fetch(origin).then((response) => response.text());
    expect(initialHtml).toContain(`http://127.0.0.1:${daemonPort}/overlay.js`);
    expect(initialHtml).toContain('ORIGINAL_LOCALHOST_COPY');

    socket = new WebSocket(`ws://127.0.0.1:${daemonPort}/ws`, { origin });
    const hello = nextMessage(socket, 'hello');
    await new Promise<void>((resolve, reject) => { socket!.once('open', resolve); socket!.once('error', reject); });
    expect(await hello).toMatchObject({ agentProvider: 'codex', agentAvailable: true });

    const chunk = nextMessage(socket, 'agent-chunk');
    const done = nextMessage(socket, 'agent-done');
    socket.send(JSON.stringify({
      type: 'agent-message',
      content: 'Replace the heading copy.',
      providers: ['codex'],
      context: { url: origin, selectedElement: 'main > h1' }
    }));

    expect(await chunk).toMatchObject({ provider: 'codex', content: 'Updated the localhost heading.' });
    expect(await done).toMatchObject({ provider: 'codex', content: 'Updated the localhost heading.' });
    expect(readFileSync(join(root, 'index.html'), 'utf8')).toContain('AGENT_EDIT_VISIBLE');
    expect(await fetch(origin).then((response) => response.text())).toContain('AGENT_EDIT_VISIBLE');
  });
});
