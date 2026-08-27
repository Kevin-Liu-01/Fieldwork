// Vite plugin: injects the Fieldwork overlay into the app's HTML during dev
// and boots the daemon alongside the Vite dev server.
import { resolve } from 'node:path';
import { daemonHealth, startDaemon } from './daemon.js';
import { DEFAULT_DAEMON_PORT } from './protocol.js';
export function viteAllowedOrigins(appPort, https = false, resolvedLocalUrls = []) {
    const protocol = https ? 'https' : 'http';
    const origins = resolvedLocalUrls.flatMap((url) => {
        try {
            return [new URL(url).origin];
        }
        catch {
            return [];
        }
    });
    return [...new Set([
            ...origins,
            `${protocol}://127.0.0.1:${appPort}`,
            `${protocol}://localhost:${appPort}`
        ])];
}
export function fieldwork(options = {}) {
    const port = options.port ?? DEFAULT_DAEMON_PORT;
    const enabled = options.enabled ?? true;
    let daemon = null;
    let isDev = false;
    let daemonReady = false;
    let daemonBoot = Promise.resolve();
    return {
        name: 'fieldwork',
        apply: 'serve',
        configResolved(config) {
            isDev = config.command === 'serve';
        },
        configureServer(server) {
            if (!enabled)
                return;
            daemonBoot = new Promise((resolveBoot) => {
                const boot = async () => {
                    try {
                        const address = server.httpServer?.address();
                        const appPort = address && typeof address !== 'string' ? address.port : (server.config.server.port ?? 5173);
                        const appOrigins = viteAllowedOrigins(appPort, Boolean(server.config.server.https), server.resolvedUrls?.local ?? []);
                        const existing = await daemonHealth(port);
                        if (existing) {
                            const originsMatch = appOrigins.every((origin) => existing.allowedOrigins?.includes(origin));
                            if (resolve(existing.projectRoot) === resolve(server.config.root) && originsMatch) {
                                daemonReady = true;
                                server.config.logger.info(`[fieldwork] reusing daemon on :${port}`);
                                return;
                            }
                            const reason = resolve(existing.projectRoot) !== resolve(server.config.root)
                                ? `belongs to ${existing.projectRoot}`
                                : 'was started for a different Vite origin';
                            server.config.logger.error(`[fieldwork] port ${port} ${reason}; restart it or choose another Fieldwork port for ${server.config.root}`);
                            return;
                        }
                        daemon = await startDaemon({
                            port,
                            projectRoot: server.config.root,
                            designSystem: options.designSystem,
                            agentProvider: options.agentProvider,
                            claudeBinary: options.claudeBinary,
                            codexBinary: options.codexBinary,
                            codexModel: options.codexModel,
                            permissionMode: options.permissionMode,
                            skipPermissions: options.skipPermissions,
                            allowedOrigins: appOrigins
                        });
                        daemonReady = true;
                        server.httpServer?.on('close', () => daemon?.close());
                    }
                    catch (error) {
                        server.config.logger.error(`[fieldwork] failed to start daemon: ${error}`);
                    }
                    finally {
                        resolveBoot();
                    }
                };
                if (server.httpServer?.listening || !server.httpServer)
                    void boot();
                else
                    server.httpServer.once('listening', () => void boot());
            });
        },
        async transformIndexHtml() {
            await daemonBoot;
            if (!enabled || !isDev || !daemonReady)
                return;
            return [
                {
                    tag: 'script',
                    attrs: { src: `http://127.0.0.1:${port}/overlay.js`, defer: true },
                    injectTo: 'body'
                },
                {
                    tag: 'script',
                    children: `window.__FIELDWORK_PORT__ = ${port};`,
                    injectTo: 'head'
                }
            ];
        }
    };
}
/** @deprecated Use `fieldwork`. */
export const designIDE = fieldwork;
export default fieldwork;
//# sourceMappingURL=vite-plugin.js.map