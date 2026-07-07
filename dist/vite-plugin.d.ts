import type { Plugin } from 'vite';
import type { DesignSystemConfig } from './types.js';
export interface DesignIDEPluginOptions {
    /** Daemon port. Defaults to 9876. */
    port?: number;
    /** Design system config; falls back to design-ide.config.json in project root. */
    designSystem?: DesignSystemConfig;
    /** Claude CLI binary. Defaults to `claude`. */
    claudeBinary?: string;
    /** Agent permission mode. Defaults to `acceptEdits`. */
    permissionMode?: string;
    /** Auto-approve all agent actions without confirmation. Use with caution. */
    skipPermissions?: boolean;
    /** Disable without removing from config. */
    enabled?: boolean;
}
export declare function designIDE(options?: DesignIDEPluginOptions): Plugin;
export default designIDE;
//# sourceMappingURL=vite-plugin.d.ts.map