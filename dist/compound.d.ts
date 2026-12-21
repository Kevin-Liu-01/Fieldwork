import type { Root } from 'postcss';
import type { SavedStyle } from './agentAdapter.js';
import type { StylePatch } from './stylePatch.js';
type Commit = (saved: SavedStyle, message: string) => {
    saved: SavedStyle;
    message: string;
};
export declare function planCompound(note: string): {
    file: string | undefined;
    patch(sheet: Root, file: string, selector: string, target: string, commit: Commit): StylePatch | undefined;
} | undefined;
export {};
//# sourceMappingURL=compound.d.ts.map