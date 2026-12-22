import type { AgentProvider } from './agentAdapter.js';
import { type CodexAdapterOptions } from './codexAdapter.js';
import type { DesignSystemConfig } from './types.js';
export interface DaemonOptions {
    port?: number;
    projectRoot?: string;
    designSystem?: DesignSystemConfig;
    agentProvider?: AgentProvider;
    claudeBinary?: string;
    codexBinary?: string;
    codexModel?: string;
    codexReasoningEffort?: CodexAdapterOptions['reasoningEffort'];
    /** Enable persistent Codex streaming and allow direct patches to these project stylesheets. */
    liveStylesheets?: string[];
    liveSources?: 'auto' | string[] | (() => string[]);
    permissionMode?: string;
    skipPermissions?: boolean;
    /** Exact browser origins allowed to connect to this project daemon. */
    allowedOrigins?: string[];
}
export interface Daemon {
    port: number;
    close: () => Promise<void>;
}
export declare function copyWorkspace(from: string, to: string): void;
export declare function startDaemon(options?: DaemonOptions): Promise<Daemon>;
export interface DaemonHealth {
    ok: boolean;
    projectRoot: string;
    allowedOrigins: string[];
}
export declare function daemonHealth(port: number): Promise<DaemonHealth | null>;
export declare function daemonAlive(port: number): Promise<boolean>;
//# sourceMappingURL=daemon.d.ts.map