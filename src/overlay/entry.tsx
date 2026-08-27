// Overlay bootstrap: fetches the design system from the daemon, mounts the
// panel into a dedicated container, and exposes a handle on window for debugging.

import React from 'react';
import { createRoot } from 'react-dom/client';
import type { DesignSystemConfig } from '../types.js';
import { DEFAULT_DAEMON_PORT } from '../protocol.js';
import { OverlayClient } from './client.js';
import { FieldworkPanel } from './FieldworkPanel.js';

declare global {
  interface Window {
    __FIELDWORK_PORT__?: number;
    __fieldwork?: { client: OverlayClient; port: number };
    __DESIGN_IDE_PORT__?: number;
    __designIde?: { client: OverlayClient; port: number };
  }
}

async function boot(): Promise<void> {
  if (window.__fieldwork || window.__designIde) return; // already mounted (HMR / double inject)
  const port = window.__FIELDWORK_PORT__ ?? window.__DESIGN_IDE_PORT__ ?? DEFAULT_DAEMON_PORT;

  let designSystem: DesignSystemConfig;
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/design-system`);
    designSystem = await res.json();
  } catch (e) {
    console.warn('[fieldwork] daemon unreachable, overlay not mounted:', e);
    return;
  }

  const container = document.createElement('div');
  container.setAttribute('data-fieldwork', 'container');
  document.body.appendChild(container);

  const client = new OverlayClient(port);
  window.__fieldwork = { client, port };

  createRoot(container).render(
    <FieldworkPanel designSystem={designSystem} client={client} port={port} />
  );
  console.log(`[fieldwork] overlay mounted (daemon :${port})`);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void boot());
} else {
  void boot();
}
