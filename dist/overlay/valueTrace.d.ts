import type { SyntaxNode as Node } from '@lezer/common';
import type { HTMLSource } from './sourceEditor.js';
import type { RecordTarget } from '../records.js';
import type { ListPlan } from '../recordPlans.js';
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
export declare function instanceKey(el: HTMLElement, list?: Element): string | undefined;
export declare function traceValues(files: Map<string, string>, host: HTMLSource, key?: string, remote?: RecordTarget, plans?: Map<string, ListPlan[]>): (((expression: string) => (Value | {
    instance: true;
    field: string;
    api?: ListPlan;
}) | undefined) & {
    api: ListPlan | undefined;
}) | undefined;
export type ValueChange = {
    expression: string;
    before: string;
    after: string;
};
export declare function patchRecord(trace: ReturnType<typeof traceValues>, record: RecordTarget, changes: ValueChange[]): {
    [x: string]: string | number;
};
export declare function patchValues(trace: ReturnType<typeof traceValues>, changes: ValueChange[]): {
    source: HTMLSource;
    code: string;
    label: string;
} | undefined;
export {};
//# sourceMappingURL=valueTrace.d.ts.map