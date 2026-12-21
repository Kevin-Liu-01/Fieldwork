import type { Plugin, ViteDevServer } from 'vite';
import { type DaemonOptions } from './daemon.js';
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
    /** Low for interactive feedback; use inherit for the CLI default. */
    codexReasoningEffort?: DaemonOptions['codexReasoningEffort'];
    /** Enable warm streaming and allow fast source edits only in these CSS files. */
    liveStylesheets?: string[];
    /** Approved paths, or 'auto' for the local index.html and its client imports. */
    liveSources?: string[] | 'auto';
    /** Agent permission mode. Defaults to `acceptEdits`. */
    permissionMode?: string;
    /** Auto-approve all agent actions without confirmation. Use with caution. */
    skipPermissions?: boolean;
    /** Disable without removing from config. */
    enabled?: boolean;
}
export declare function viteAllowedOrigins(appPort: number, https?: boolean, resolvedLocalUrls?: string[]): string[];
export declare function clientSources(root: string, graph: Pick<ViteDevServer['moduleGraph'], 'getModuleById'>): string[];
export declare function designIDE(options?: DesignIDEPluginOptions): Plugin;
export { designIDE as fieldwork, type DesignIDEPluginOptions as FieldworkPluginOptions };
export default designIDE;
//# sourceMappingURL=vite-plugin.d.ts.map