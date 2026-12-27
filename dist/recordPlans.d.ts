export type ApiPlan = {
    path: string;
    key: string;
    revision: string;
    fields: string[];
    idParam: string;
    versionParam: string;
    envelope?: string;
};
export type ListPlan = ApiPlan & {
    from: number;
    to: number;
};
export declare function clientLists(text: string): {
    path: string;
    from: number;
    to: number;
}[];
export declare function routePlan(path: string, text: string): ApiPlan | undefined;
export declare function recordPlans(root: string, text: string): ListPlan[];
//# sourceMappingURL=recordPlans.d.ts.map