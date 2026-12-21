import type { Edits } from './liveStyles.js';
export declare function writeDeclarations(rule: string, edits: Edits): string;
export declare function focusCSS(el: HTMLElement, selector: string, text: string): {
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
    write: (edits: Edits) => string;
};
export declare function selectionDraft(el: HTMLElement, selector: string, text: string, before: string): {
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
    write: (edits: Edits) => string;
    edits: Edits;
    reset: string;
    change: (name?: string, value?: string) => string;
};
//# sourceMappingURL=cssDraft.d.ts.map