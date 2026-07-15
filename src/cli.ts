#!/usr/bin/env node
// Standalone daemon launcher: `design-ide [--port 9876] [--root .] [--agent codex|claude|none]`
// Use this when the app isn't Vite — add the overlay script tag manually:
//   <script src="http://localhost:9876/overlay.js" defer></script>

import { startDaemon } from './daemon.js';
import { DEFAULT_DAEMON_PORT } from './protocol.js';

function argValue(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  return idx !== -1 ? process.argv[idx + 1] : undefined;
}

function hasFlag(flag: string): boolean {
  return process.argv.includes(flag);
}

const port = Number(argValue('--port') ?? process.env.DESIGN_IDE_PORT ?? DEFAULT_DAEMON_PORT);
const projectRoot = argValue('--root') ?? process.cwd();
const skipPermissions = hasFlag('--dangerously-skip-permissions');
const agentProvider = (argValue('--agent') ?? process.env.DESIGN_IDE_AGENT ?? 'codex') as 'codex' | 'claude' | 'none';
const codexModel = argValue('--model') ?? process.env.DESIGN_IDE_MODEL;

startDaemon({ port, projectRoot, skipPermissions, agentProvider, codexModel }).then(({ port: p }) => {
  console.log(`
  Design IDE daemon running.

  Vite apps:      add designIDE() from '@kevinliu/design-ide/vite' to plugins.
  Any other app:  add to your HTML:
                  <script src="http://localhost:${p}/overlay.js" defer></script>

  Agent:          ${agentProvider}${codexModel ? ` (${codexModel})` : ''}
  Overlay:        open the DESIGN handle on the right edge of your app.
  ${skipPermissions ? '\n  WARNING: Auto-approving agent actions (--dangerously-skip-permissions enabled)' : ''}
`);
});

process.on('SIGINT', () => process.exit(0));
