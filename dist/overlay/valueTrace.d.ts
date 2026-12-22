import type { SyntaxNode as Node } from '@lezer/common';
import type { HTMLSource } from './sourceEditor.js';
type Module = {
    file: string;
    text: string;
    root: Node;
};
type Value = {
    mod: Module;
    node: Node;
    record: Node;
    path: string;
    instance?: boolean;
};
export declare function instanceKey(el: HTMLElement): string | undefined;
export declare function traceValues(files: Map<string, string>, host: HTMLSource, key?: string): ((expression: string) => Value | undefined) | undefined;
export type ValueChange = {
    expression: string;
    before: string;
    after: string;
};
export declare function patchValues(trace: ReturnType<typeof traceValues>, changes: ValueChange[]): {
    source: HTMLSource;
    code: string;
    label: string;
} | undefined;
export {};
//# sourceMappingURL=valueTrace.d.ts.map