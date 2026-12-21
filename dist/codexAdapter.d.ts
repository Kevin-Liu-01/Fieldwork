import type { AgentAdapter, StreamHandlers } from './agentAdapter.js';
import type { StylePatch } from './stylePatch.js';
import type { SourcePlan } from './sourceStream.js';
export interface CodexAdapterOptions {
    cwd: string;
    binary?: string;
    model?: string;
    compose?: boolean;
    reasoningEffort?: 'low' | 'medium' | 'high' | 'inherit';
    sandbox?: 'read-only' | 'workspace-write' | 'danger-full-access';
    systemPromptAppend?: string;
}
export declare class CodexAdapter implements AgentAdapter {
    private options;
    readonly provider: "codex";
    private threadId;
    private session?;
    private running;
    private current;
    private readonly binary;
    private readonly cwd;
    private readonly model?;
    private readonly effort;
    private readonly sandbox;
    private readonly systemPromptAppend;
    constructor(options: CodexAdapterOptions);
    isAvailable(): boolean;
    get busy(): boolean;
    warmUp(): void;
    abort(): void;
    send(prompt: string, handlers: StreamHandlers, imagePath?: string, patch?: StylePatch, explore?: boolean, source?: SourcePlan): void;
    private stream;
}
//# sourceMappingURL=codexAdapter.d.ts.map