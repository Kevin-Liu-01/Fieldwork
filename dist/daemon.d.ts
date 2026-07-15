import type { AgentProvider } from './agentAdapter.js';
import type { DesignSystemConfig } from './types.js';
export interface DaemonOptions {
    port?: number;
    projectRoot?: string;
    designSystem?: DesignSystemConfig;
    agentProvider?: AgentProvider;
    claudeBinary?: string;
    codexBinary?: string;
    codexModel?: string;
    permissionMode?: string;
    skipPermissions?: boolean;
}
export interface Daemon {
    port: number;
    close: () => void;
}
export declare function copyWorkspace(from: string, to: string): void;
export declare function startDaemon(options?: DaemonOptions): Promise<Daemon>;
export declare function daemonAlive(port: number): Promise<boolean>;
//# sourceMappingURL=daemon.d.ts.map