// Vite plugin: injects the Design IDE overlay into the app's HTML during dev
// and boots the daemon alongside the Vite dev server.
import { daemonAlive, startDaemon } from './daemon.js';
import { DEFAULT_DAEMON_PORT } from './protocol.js';
export function designIDE(options = {}) {
    const port = options.port ?? DEFAULT_DAEMON_PORT;
    const enabled = options.enabled ?? true;
    let daemon = null;
    let isDev = false;
    return {
        name: 'design-ide',
        apply: 'serve',
        configResolved(config) {
            isDev = config.command === 'serve';
        },
        async configureServer(server) {
            if (!enabled)
                return;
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
            }
            catch (e) {
                server.config.logger.error(`[design-ide] failed to start daemon: ${e}`);
            }
        },
        transformIndexHtml() {
            if (!enabled || !isDev)
                return;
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
//# sourceMappingURL=vite-plugin.js.map