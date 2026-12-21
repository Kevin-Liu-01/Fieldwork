import { type Edits } from './liveStyles.js';
import type { SavedStyle } from '../agentAdapter.js';
/** Only preview unambiguous, bounded CSS values. Codex still owns the source edit. */
export declare function quickEdits(note: string, button: boolean, fonts?: string[]): Edits;
export declare function prepareEdit(note: string, selector?: string | null, document?: Document): {
    hint: string;
    css: string;
    key: string;
    edits: Edits;
} | undefined;
export declare function matchesPage(edit: SavedStyle, document?: Document): boolean;
//# sourceMappingURL=quickPreview.d.ts.map