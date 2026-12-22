export declare function isClientSource(file: string): boolean;
export declare function inspectSource(root: string, allowed: string[], file: string, edit?: {
    before: string;
    text: string;
}): string;
type SourceDraft = {
    file: string;
    text: string;
    cursor: number;
};
/** Only the local project can opt files in. Browser data never chooses a path. */
export declare function planSource(root: string, files: string[], request: string, viewportWidth?: number): {
    prompt: string;
    changes: Set<string>;
    maxWidth: number | undefined;
    preview(output: string): {
        file: string;
        text: string;
        cursor: number;
    } | undefined;
    push(output: string, saved: (file: string, line: number, code: string) => void, ready?: (draft: SourceDraft) => void): void;
    finish(output: string, saved: (file: string, line: number, code: string) => void, ready?: (draft: SourceDraft) => void): boolean;
    complete(output: string): boolean;
} | undefined;
export type SourcePlan = NonNullable<ReturnType<typeof planSource>>;
export {};
//# sourceMappingURL=sourceStream.d.ts.map