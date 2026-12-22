#!/usr/bin/env node
// Standalone daemon launcher: `fieldwork [--port 9876] [--root .] [--agent codex|claude|none]`
// Use this when the app isn't Vite — add the overlay script tag manually:
//   <script src="http://127.0.0.1:9876/overlay.js" defer></script>

import { startDaemon } from './daemon.js';
import { DEFAULT_DAEMON_PORT } from './protocol.js';
import { isClientSource } from './sourceStream.js';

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
const allowedOrigin = argValue('--origin') ?? process.env.DESIGN_IDE_ORIGIN ?? 'http://127.0.0.1:5173';
const sources=argValue('--sources');
const liveSources=sources==='auto'?'auto':sources?.split(',').map(file=>file.trim());
if(Array.isArray(liveSources) && (!liveSources.every(isClientSource) || liveSources.length>32))
  throw Error('Pass up to 32 comma-separated client source paths relative to --root.');

if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error(`Invalid --port: ${port}. Choose an integer from 1024 to 65535.`);
}
if (!['codex', 'claude', 'none'].includes(agentProvider)) {
  throw new Error(`Invalid --agent: ${agentProvider}. Use codex, claude, or none.`);
}

startDaemon({ port, projectRoot, skipPermissions, agentProvider, codexModel, liveSources, allowedOrigins: [allowedOrigin] }).then(({ port: p }) => {
  console.log(`
  Fieldwork daemon running.

  Vite apps:      add fieldwork() from '@kevinliu/fieldwork/vite' to plugins.
  Any other app:  add to your HTML:
                  <script src="http://127.0.0.1:${p}/overlay.js" defer></script>

  Agent:          ${agentProvider}${codexModel ? ` (${codexModel})` : ''}
  Browser origin: ${allowedOrigin}
  Overlay:        open the DESIGN handle on the right edge of your app.
  ${skipPermissions ? '\n  WARNING: Auto-approving agent actions (--dangerously-skip-permissions enabled)' : ''}
`);
});

process.on('SIGINT', () => process.exit(0));
