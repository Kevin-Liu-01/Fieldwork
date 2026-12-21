import type { CodexAdapterOptions } from './codexAdapter.js';
import type { StreamHandlers } from './agentAdapter.js';
type Mode = 'style' | 'edit' | 'explore' | 'compose';
/** One private stdio transport per project. Starting a thread makes no model request. */
export declare class CodexSession {
    private options;
    private instructions;
    private readonly child;
    private readonly requests;
    private readonly ready;
    private nextId;
    private threads;
    private active?;
    private closed;
    constructor(options: CodexAdapterOptions, instructions: string);
    private write;
    private call;
    private thread;
    get available(): boolean;
    prepareComposer(): void;
    close(): void;
    run(prompt: string, mode: Mode, handlers: StreamHandlers, image?: string, onPatch?: (output: string) => void): Promise<{
        text: string;
        threadId: string;
    }>;
}
export {};
//# sourceMappingURL=codexSession.d.ts.map