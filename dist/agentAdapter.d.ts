export type SupportedAgentProvider = 'claude' | 'codex';
export type AgentProvider = SupportedAgentProvider | 'none';
export type AgentEffort = 'low' | 'medium' | 'high' | 'xhigh' | 'max';
export interface AgentRunOptions {
    model?: string;
    effort?: AgentEffort;
}
export interface AgentRuntimeConfig extends AgentRunOptions {
    provider: SupportedAgentProvider;
    label: string;
    active: boolean;
    available: boolean;
    busy: boolean;
    models: string[];
    efforts: AgentEffort[];
}
export interface StreamHandlers {
    onChunk: (text: string) => void;
    onDone: (fullText: string, sessionId?: string) => void;
    onError: (message: string) => void;
}
export interface AgentAdapter {
    readonly provider: SupportedAgentProvider;
    isAvailable(): boolean;
    readonly busy: boolean;
    abort(): void;
    reset(): void;
    send(prompt: string, handlers: StreamHandlers, options?: AgentRunOptions): void;
}
export declare const FIELDWORK_SYSTEM_PROMPT: string;
//# sourceMappingURL=agentAdapter.d.ts.map