export type Edits = Record<string, string>;
export type Drafts = Record<string, Edits>;
export declare function previewCSS(drafts: Drafts, live?: boolean, exclude?: string | null): string;
export declare function updateDraft(drafts: Drafts, selector: string, property?: string, value?: string): Drafts;
export declare function rgbHex(color: string): string;
//# sourceMappingURL=liveStyles.d.ts.map