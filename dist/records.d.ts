/** Client-side, per-list opt-in. Only the app knows how to authorize and
 * commit a patch. The revision must change on each successful update. */
type Scalar = string | number;
type Keys<Row> = {
    [K in keyof Row]-?: Row[K] extends Scalar ? K : never;
}[keyof Row] & string;
type FieldMap = Record<string, Scalar>;
export type RecordSource<Row, Id extends Keys<Row>, Version extends Keys<Row>, Field extends Exclude<Keys<Row>, Id | Version>> = {
    name: string;
    rows: readonly Row[];
    key: Id;
    version: Version;
    fields: readonly Field[];
    update: (patch: {
        id: Row[Id];
        version: Row[Version];
        changes: Partial<Pick<Row, Field>>;
    }) => Promise<Row>;
};
declare const binding: unique symbol;
type List = Element & {
    [binding]?: (key: string) => RecordTarget;
};
export type RecordTarget = {
    name: string;
    key: string;
    id: Scalar;
    version: Scalar;
    values: FieldMap;
    commit: (changes: FieldMap) => Promise<void>;
};
export declare function recordSource<Row, Id extends Keys<Row>, Version extends Keys<Row>, Field extends Exclude<Keys<Row>, Id | Version>>(source: RecordSource<Row, Id, Version, Field>): (element: Element | null) => void;
export declare function boundList(el: Element): {
    list: List;
    lookup: (key: string) => RecordTarget;
} | undefined;
export {};
//# sourceMappingURL=records.d.ts.map