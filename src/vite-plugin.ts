// Vite plugin: injects the Design IDE overlay into the app's HTML during dev
// and boots the daemon alongside the Vite dev server.

import type { Plugin } from 'vite';
import { daemonAlive, startDaemon, type Daemon } from './daemon.js';
import { DEFAULT_DAEMON_PORT } from './protocol.js';
import type { DesignSystemConfig } from './types.js';
import type { AgentProvider } from './agentAdapter.js';

export interface DesignIDEPluginOptions {
  /** Daemon port. Defaults to 9876. */
  port?: number;
  /** Design system config; falls back to design-ide.config.json in project root. */
  designSystem?: DesignSystemConfig;
  /** Claude CLI binary. Defaults to `claude`. */
  claudeBinary?: string;
  /** Coding agent used for implementation. Defaults to `codex`. */
  agentProvider?: AgentProvider;
  /** Codex CLI binary. Defaults to `codex`. */
  codexBinary?: string;
  /** Optional Codex model override. */
  codexModel?: string;
  /** Agent permission mode. Defaults to `acceptEdits`. */
  permissionMode?: string;
  /** Auto-approve all agent actions without confirmation. Use with caution. */
  skipPermissions?: boolean;
  /** Disable without removing from config. */
  enabled?: boolean;
}

export function designIDE(options: DesignIDEPluginOptions = {}): Plugin {
  const port = options.port ?? DEFAULT_DAEMON_PORT;
  const enabled = options.enabled ?? true;
  let daemon: Daemon | null = null;
  let isDev = false;

  return {
    name: 'design-ide',
    apply: 'serve',

    configResolved(config) {
      isDev = config.command === 'serve';
    },

    async configureServer(server) {
      if (!enabled) return;
      if (await daemonAlive(port)) {
        server.config.logger.info(`[design-ide] reusing daemon on :${port}`);
        return;
      }
      try {
        daemon = await startDaemon({
          port,
          projectRoot: server.config.root,
          designSystem: options.designSystem,
          agentProvider: options.agentProvider,
          claudeBinary: options.claudeBinary,
          codexBinary: options.codexBinary,
          codexModel: options.codexModel,
          permissionMode: options.permissionMode,
          skipPermissions: options.skipPermissions
        });
        server.httpServer?.on('close', () => daemon?.close());
      } catch (e) {
        server.config.logger.error(`[design-ide] failed to start daemon: ${e}`);
      }
    },

    transformIndexHtml() {
      if (!enabled || !isDev) return;
      return [
        {
          tag: 'script',
          attrs: { src: `http://localhost:${port}/overlay.js`, defer: true },
          injectTo: 'body'
        },
        {
          tag: 'script',
          children: `window.__DESIGN_IDE_PORT__ = ${port};`,
          injectTo: 'head'
        }
      ];
    }
  };
}

export default designIDE;
