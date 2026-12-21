// Overlay bootstrap: fetches the design system from the daemon, mounts the
// panel into a dedicated container, and exposes a handle on window for debugging.

import React from 'react';
import { createRoot } from 'react-dom/client';
import type { DesignSystemConfig } from '../types.js';
import { DEFAULT_DAEMON_PORT } from '../protocol.js';
import { OverlayClient } from './client.js';
import { DesignIDEPanel } from './DesignIDEPanel.js';

declare global {
  interface Window {
    __DESIGN_IDE_PORT__?: number;
    __designIde?: { client: OverlayClient; port: number };
  }
}

const scriptURL=document.currentScript instanceof HTMLScriptElement && document.currentScript.src
  ? new URL(document.currentScript.src) : undefined;
const scriptPort=scriptURL?.hostname==='127.0.0.1' && scriptURL.pathname==='/overlay.js'?scriptURL.port:'';
async function boot(): Promise<void> {
  if (window.frameElement?.hasAttribute('data-design-ide')) return;
  if (window.__designIde) return; // already mounted (HMR / double inject)
  const port = window.__DESIGN_IDE_PORT__ ?? (Number(scriptPort)||DEFAULT_DAEMON_PORT);

  let designSystem: DesignSystemConfig;
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/design-system`);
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
    <DesignIDEPanel designSystem={designSystem} client={client} port={port} />
  );
  console.log(`[design-ide] overlay mounted (daemon :${port})`);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void boot());
} else {
  void boot();
}
