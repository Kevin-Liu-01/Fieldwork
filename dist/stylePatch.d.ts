import type { SavedStyle, StyleChange } from './agentAdapter.js';
export interface StylePatch {
    file: string;
    prompt: string;
    writing?: (output: string) => {
        file: string;
        text: string;
        cursor: number;
    } | undefined;
    preview?: (output: string) => StyleChange[];
    apply: (output: string) => {
        message: string;
        saved: SavedStyle;
    } | undefined;
}
export declare function planStylePatch(root: string, files: string[], note: string, target?: string, hint?: string): StylePatch | undefined;
//# sourceMappingURL=stylePatch.d.ts.map