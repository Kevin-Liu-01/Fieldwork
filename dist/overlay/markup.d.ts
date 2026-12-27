import type { HTMLSource } from './sourceEditor.js';
export declare function markup(el: HTMLElement): string;
export declare function exactSource(el: HTMLElement, match?: HTMLSource, before?: string): HTMLSource | undefined;
type JSXDraft = {
    source?: HTMLSource;
    code?: string;
    issue?: string;
    label?: string;
    record?: {
        save: () => Promise<void>;
        changes: Record<string, string | number>;
    };
};
export declare function jsxDraft(el: HTMLElement, source?: HTMLSource, draft?: Draft): JSXDraft | undefined;
export declare function preview(el: HTMLElement, text: string): void;
export declare function markupKey(el: HTMLElement): string;
type Draft = {
    before: string;
    text: string;
    preview: string;
    source?: HTMLSource;
    issue?: string;
    error?: string;
    busy?: boolean;
};
type Patches = Map<string, string>;
export declare class MarkupSession {
    private key?;
    drafts: Map<string, Draft>;
    saved: Patches;
    private stored;
    constructor(key?: string | undefined, initial?: Patches);
    snapshot(): Map<string, string>;
    apply(page: Document, original?: boolean): void;
    change(el: HTMLElement, text: string, before: string, source?: HTMLSource): void;
    save(key: string, source: HTMLSource | undefined, write: (source: HTMLSource, text: string) => Promise<void>, jsx?: JSXDraft): Promise<true | undefined>;
}
export {};
//# sourceMappingURL=markup.d.ts.map