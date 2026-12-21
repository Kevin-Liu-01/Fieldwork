export type Declaration = {
    name: string;
    value: string;
    important: boolean;
};
export type MatchedRule = {
    selector: string;
    origin: string;
    inherited?: string;
    properties: Declaration[];
    media: string;
};
export declare function declarations(css: string, ancestor?: boolean): Declaration[];
export declare function matchedRules(el: HTMLElement): MatchedRule[];
export declare function validValue(name: string, value: string): boolean;
export declare function hexColor(value: string): string;
//# sourceMappingURL=ruleReader.d.ts.map