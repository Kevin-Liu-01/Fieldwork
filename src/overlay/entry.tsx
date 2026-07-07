// Overlay bootstrap: fetches the design system from the daemon, mounts the
// panel into a dedicated container, and exposes a handle on window for debugging.

import React from 'react';
import { createRoot } from 'react-dom/client';
import type { DesignSystemConfig } from '../types.js';
import { DEFAULT_DAEMON_PORT } from '../protocol.js';
import { OverlayClient } from './client.js';
import { IntegratedPanel } from './IntegratedPanel.js';

declare global {
  interface Window {
    __DESIGN_IDE_PORT__?: number;
    __designIde?: { client: OverlayClient; port: number };
  }
}

async function boot(): Promise<void> {
  if (window.__designIde) return; // already mounted (HMR / double inject)
  const port = window.__DESIGN_IDE_PORT__ ?? DEFAULT_DAEMON_PORT;

  let designSystem: DesignSystemConfig;
  try {
    const res = await fetch(`http://localhost:${port}/api/design-system`);
    designSystem = await res.json();
  } catch (e) {
    console.warn('[design-ide] daemon unreachable, overlay not mounted:', e);
    return;
  }

  const container = document.createElement('div');
  container.setAttribute('data-design-ide', 'container');
  document.body.appendChild(container);

  const client = new OverlayClient(port);
  window.__designIde = { client, port };

  createRoot(container).render(
    <IntegratedPanel designSystem={designSystem} client={client} port={port} />
  );
  console.log(`[design-ide] overlay mounted (daemon :${port})`);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void boot());
} else {
  void boot();
}
