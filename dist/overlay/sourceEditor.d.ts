import { traceValues } from './valueTrace.js';
import type { AgentEdit, Writing } from '../protocol.js';
type Buffer = {
    file: string;
    before: string;
    text: string;
    preview: string;
    issue?: string;
};
export type EditorBuffer = Buffer;
export type HTMLSource = {
    file: string;
    before: string;
    from: number;
    to: number;
    key?: string;
    trace?: ReturnType<typeof traceValues>;
};
export type Payload = {
    action: 'list' | 'read' | 'save' | 'format';
    file?: string;
    before?: string;
    text?: string;
};
declare function projectRequest(base: string, payload: Payload, signal?: AbortSignal): Promise<{
    files: string[];
    text: string;
}>;
export declare function checkCSS(text: string): string;
type Recovery = {
    time: number;
    visible: boolean;
    files: string[];
    draft?: Buffer;
    edit?: AgentEdit;
    file: string;
};
export declare function recoverEditor(base: string): Recovery | undefined;
export type ProjectRequest = typeof projectRequest;
export declare function useSourceEditor(base: string, page: Document, enabled: boolean, compare: boolean, selected: HTMLElement | null, running: boolean, recovery?: Recovery, styles?: boolean, selector?: string, compareSelection?: boolean, request?: ProjectRequest, beforeEdit?: () => void): {
    files: string[];
    buffer: Buffer | undefined;
    selection: {
        rule: string;
        fields: Map<string, {
            from: number;
            to: number;
            value: string;
            start: number;
            end: number;
        }>;
        shared: boolean;
        start: number;
        end: number;
        target: string;
        media: string | undefined;
        write: (edits: import("./liveStyles.js").Edits) => string;
        edits: import("./liveStyles.js").Edits;
        reset: string;
        change: (name?: string, value?: string) => string;
    } | undefined;
    open: (file?: string, edit?: AgentEdit) => Promise<void>;
    busy: boolean;
    error: string;
    dirty: boolean;
    change: (text: string) => void;
    save: () => Promise<string | undefined>;
    format: (file: string, text: string) => Promise<string>;
    revision: number;
    generation: number;
    saved: boolean;
    css: boolean | undefined;
    live: boolean | undefined;
    auto: boolean;
    setAuto: import("react").Dispatch<import("react").SetStateAction<boolean>>;
    loadCSS: (next: EditorBuffer) => void;
    htmlMatch: HTMLSource | undefined;
    saveHTML: ({ file, before, from, to }: HTMLSource, fragment: string) => Promise<void>;
    jsxLive: boolean;
    follow: (edit: AgentEdit) => boolean;
    begin: () => void;
    resume: () => void;
    pause: () => void;
    paused: boolean;
    highlight: AgentEdit | undefined;
    latest: AgentEdit | undefined;
    running: boolean;
    touched: AgentEdit[];
    write: (draft?: Writing) => boolean;
    append: (added: string) => void;
    clearStream: () => void;
    pending: Writing | undefined;
    matches: string[];
    finding: boolean;
    incoming: Writing | undefined;
};
export type EditorSource = ReturnType<typeof useSourceEditor>;
export {};
//# sourceMappingURL=sourceEditor.d.ts.map