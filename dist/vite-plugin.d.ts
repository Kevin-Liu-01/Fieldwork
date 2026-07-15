import type { Plugin } from 'vite';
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
export declare function viteAllowedOrigins(appPort: number, https?: boolean, resolvedLocalUrls?: string[]): string[];
export declare function designIDE(options?: DesignIDEPluginOptions): Plugin;
export default designIDE;
//# sourceMappingURL=vite-plugin.d.ts.map