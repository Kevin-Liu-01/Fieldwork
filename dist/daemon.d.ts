import type { DesignSystemConfig } from './types.js';
export interface DaemonOptions {
    port?: number;
    /** Project root the agent edits and where .design-ide/ state lives. */
    projectRoot?: string;
    designSystem?: DesignSystemConfig;
    /** Claude CLI binary. Defaults to `claude`. */
    claudeBinary?: string;
    /** Permission mode for the agent. Defaults to `acceptEdits`. */
    permissionMode?: string;
    /** Auto-approve all agent actions without confirmation. Use with caution. */
    skipPermissions?: boolean;
}
export interface Daemon {
    port: number;
    close: () => void;
}
export declare function startDaemon(options?: DaemonOptions): Promise<Daemon>;
/** Check whether a daemon is already listening on a port. */
export declare function daemonAlive(port: number): Promise<boolean>;
//# sourceMappingURL=daemon.d.ts.map