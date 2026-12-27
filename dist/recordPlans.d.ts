import ts from 'typescript';
export type ApiPlan = {
    path: string;
    key: string;
    revision: string;
    fields: string[];
    idParam: string;
    versionParam: string;
    envelope?: string;
};
export declare function nodes<T extends ts.Node>(root: ts.Node, test: (node: ts.Node) => node is T): T[];
export type ListPlan = ApiPlan & {
    from: number;
    to: number;
};
export declare function clientLists(text: string): {
    path: string;
    from: number;
    to: number;
}[];
export declare function recordMutation(read: ts.Node, write: ts.Block, action?: boolean): {
    key: string;
    revision: string;
    fields: string[];
    values: ts.Expression[];
} | undefined;
export declare function routePlan(path: string, text: string): ApiPlan | undefined;
export declare function recordPlans(root: string, text: string): ListPlan[];
//# sourceMappingURL=recordPlans.d.ts.map