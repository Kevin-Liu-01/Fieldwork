#!/usr/bin/env node
import type { AgentProvider } from './agentAdapter.js';
import { type DaemonHealth } from './daemon.js';
type Framework = 'vite' | 'next' | 'html';
type CliCommand = 'attach' | 'init' | 'doctor' | 'status' | 'help' | 'version';
export interface ParsedCliArguments {
    command: CliCommand;
    port?: number;
    root: string;
    origins: string[];
    agent?: AgentProvider;
    model?: string;
    json: boolean;
    skipPermissions: boolean;
}
export interface DoctorResult {
    root: string;
    projectName: string;
    framework: Framework;
    packageFound: boolean;
    configFound: boolean;
    codexInstalled: boolean;
    claudeInstalled: boolean;
    daemon: DaemonHealth | null;
}
export declare function parseCliArguments(argv: string[], cwd?: string): ParsedCliArguments;
export declare function detectFramework(root: string): Framework;
export declare function initializeProject(root: string, origins?: string[]): {
    created: boolean;
    path: string;
    framework: Framework;
};
export declare function inspectProject(root: string, port?: number): Promise<DoctorResult>;
export declare function runCli(argv?: string[]): Promise<number>;
export {};
//# sourceMappingURL=cli.d.ts.map