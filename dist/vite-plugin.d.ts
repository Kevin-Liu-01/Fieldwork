import type { Plugin } from 'vite';
import type { DesignSystemConfig } from './types.js';
import type { AgentProvider } from './agentAdapter.js';
export interface FieldworkPluginOptions {
    /** Daemon port. Defaults to 9876. */
    port?: number;
    /** Design system config; falls back to fieldwork.config.json in project root. */
    designSystem?: DesignSystemConfig;
    /** Claude CLI binary. Defaults to `claude`. */
    claudeBinary?: string;
    /** Initially active coding agent. All supported local CLIs remain selectable in the overlay. */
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
export declare function fieldwork(options?: FieldworkPluginOptions): Plugin;
/** @deprecated Use `fieldwork`. */
export declare const designIDE: typeof fieldwork;
/** @deprecated Use `FieldworkPluginOptions`. */
export type DesignIDEPluginOptions = FieldworkPluginOptions;
export default fieldwork;
//# sourceMappingURL=vite-plugin.d.ts.map