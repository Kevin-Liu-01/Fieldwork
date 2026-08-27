import type { AgentProvider, AgentRuntimeConfig } from './agentAdapter.js';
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
    /** Exact browser origins allowed to connect to this project daemon. */
    allowedOrigins?: string[];
}
export interface Daemon {
    port: number;
    close: () => Promise<void>;
}
export declare const DEFAULT_DESIGN_SYSTEM: DesignSystemConfig;
export declare function copyWorkspace(from: string, to: string): void;
export declare function startDaemon(options?: DaemonOptions): Promise<Daemon>;
export interface DaemonHealth {
    ok: boolean;
    projectRoot: string;
    projectName: string;
    allowedOrigins: string[];
    agentAvailable: boolean;
    agentProvider: AgentProvider;
    agents: AgentRuntimeConfig[];
    skipPermissions: boolean;
}
export declare function daemonHealth(port: number): Promise<DaemonHealth | null>;
export declare function daemonAlive(port: number): Promise<boolean>;
//# sourceMappingURL=daemon.d.ts.map