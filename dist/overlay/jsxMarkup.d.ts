import type { ValueChange } from './valueTrace.js';
export declare function reactLocation(el: HTMLElement): {
    owner: string | undefined;
    path: string | undefined;
    line: number;
} | undefined;
export declare function jsxLocations(el: HTMLElement, file: string, text: string): {
    pos: number;
    end: number;
    rank: number;
    label: string;
}[];
export declare function rewriteJSX(file: string, original: string, before: Element, after: Element, values?: ValueChange[]): string;
export declare function jsxPreview(file: string, previous: string, next: string, el: Element): string | undefined;
//# sourceMappingURL=jsxMarkup.d.ts.map