import type { AgentAdapter, AgentRunOptions, StreamHandlers } from './agentAdapter.js';
export interface CodexAdapterOptions {
    cwd: string;
    binary?: string;
    model?: string;
    sandbox?: 'read-only' | 'workspace-write' | 'danger-full-access';
    systemPromptAppend?: string;
}
export declare class CodexAdapter implements AgentAdapter {
    readonly provider: "codex";
    private threadId;
    private current;
    private readonly binary;
    private readonly cwd;
    private readonly model?;
    private readonly sandbox;
    private readonly systemPromptAppend;
    constructor(options: CodexAdapterOptions);
    isAvailable(): boolean;
    get busy(): boolean;
    abort(): void;
    reset(): void;
    send(prompt: string, handlers: StreamHandlers, options?: AgentRunOptions): void;
}
//# sourceMappingURL=codexAdapter.d.ts.map