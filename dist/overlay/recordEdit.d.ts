import { type RecordTarget } from '../records.js';
export type RecordEdit = {
    error: string;
} | {
    record: RecordTarget;
    endpoint?: string;
    action?: string;
    field?: string;
    save: (changes: RecordTarget['values']) => Promise<void>;
};
export declare function recordEdit(el: HTMLElement): RecordEdit | undefined;
//# sourceMappingURL=recordEdit.d.ts.map