export interface ClaudeCodeAdapterOptions {
    /** Working directory the agent operates in (the app's project root). */
    cwd: string;
    /** CLI binary name/path. Defaults to `claude`. */
    binary?: string;
    /** Permission mode passed to the CLI. Defaults to `acceptEdits` so design iterations apply. */
    permissionMode?: string;
    /** Extra system prompt appended to every session. */
    systemPromptAppend?: string;
}
export interface StreamHandlers {
    onChunk: (text: string) => void;
    onDone: (fullText: string, sessionId?: string) => void;
    onError: (message: string) => void;
}
export declare class ClaudeCodeAdapter {
    private sessionId;
    private current;
    private readonly binary;
    private readonly cwd;
    private readonly permissionMode;
    private readonly systemPromptAppend;
    constructor(opts: ClaudeCodeAdapterOptions);
    /** True if the CLI binary is reachable. */
    isAvailable(): boolean;
    get busy(): boolean;
    abort(): void;
    /**
     * Send one user message; streams text deltas via handlers.
     * Only one in-flight message at a time.
     */
    send(prompt: string, handlers: StreamHandlers): void;
    private handleEvent;
}
//# sourceMappingURL=claudeCodeAdapter.d.ts.map