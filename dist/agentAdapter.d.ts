export type AgentProvider = 'claude' | 'codex' | 'none';
export type StyleChange = {
    property: string;
    value: string;
    before?: string;
    hover?: boolean;
};
export type SavedStyle = StyleChange & {
    file: string;
    target: string;
    changes?: StyleChange[];
};
export type AgentActivity = 'reading' | 'editing' | 'changed' | 'replying' | 'matching' | 'generating' | 'checking' | 'searching' | 'composing' | 'persisted';
export interface StreamHandlers {
    /** Fast edit modes consume these actual model deltas as patches, not chat. */
    onDelta?: (chunk: string) => void;
    onWriting?: (draft?: {
        file: string;
        text: string;
        cursor: number;
    }) => void;
    onPatch?: (path: string, diff: string) => void;
    onEdit?: (file: string, line: number, code: string) => void;
    onStyles?: (changes: StyleChange[]) => void;
    onSource?: (url: string, label?: string) => void;
    onActivity?: (phase: AgentActivity, detail?: string) => void;
    onChunk: (text: string) => void;
    onDone: (fullText: string, sessionId?: string, saved?: SavedStyle) => void;
    onError: (message: string) => void;
}
export interface AgentAdapter {
    readonly provider: Exclude<AgentProvider, 'none'>;
    isAvailable(): boolean;
    readonly busy: boolean;
    abort(): void;
    send(prompt: string, handlers: StreamHandlers, imagePath?: string): void;
}
export declare const DESIGN_IDE_SYSTEM_PROMPT: string;
//# sourceMappingURL=agentAdapter.d.ts.map