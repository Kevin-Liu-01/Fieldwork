export declare function isClientSource(file: string): boolean;
/** Only the local project can opt files in. Browser data never chooses a path. */
export declare function planSource(root: string, files: string[], request: string, viewportWidth?: number): {
    prompt: string;
    changes: Set<string>;
    maxWidth: number | undefined;
    push(output: string, saved: (file: string, line: number, code: string) => void): void;
    complete(output: string): boolean;
} | undefined;
export type SourcePlan = NonNullable<ReturnType<typeof planSource>>;
//# sourceMappingURL=sourceStream.d.ts.map