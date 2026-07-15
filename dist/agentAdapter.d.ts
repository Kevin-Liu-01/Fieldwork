export type AgentProvider = 'claude' | 'codex' | 'none';
export interface StreamHandlers {
    onChunk: (text: string) => void;
    onDone: (fullText: string, sessionId?: string) => void;
    onError: (message: string) => void;
}
export interface AgentAdapter {
    readonly provider: Exclude<AgentProvider, 'none'>;
    isAvailable(): boolean;
    readonly busy: boolean;
    abort(): void;
    send(prompt: string, handlers: StreamHandlers): void;
}
export declare const DESIGN_IDE_SYSTEM_PROMPT: string;
//# sourceMappingURL=agentAdapter.d.ts.map