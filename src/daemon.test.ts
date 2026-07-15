import { createServer } from 'node:net';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { copyWorkspace, startDaemon, type Daemon } from './daemon.js';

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

describe('daemon', () => {
  let daemon: Daemon | undefined;
  let root: string | undefined;

  afterEach(() => {
    daemon?.close();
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

    expect(health).toMatchObject({ ok: true, agentProvider: 'none', agentAvailable: false });
    expect(config.tokens['color.accent'].value).toBe('#ef4f32');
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
