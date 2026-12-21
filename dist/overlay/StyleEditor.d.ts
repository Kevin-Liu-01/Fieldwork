import React from 'react';
import type { EditorSource } from './sourceEditor.js';
import type { UIElementAudit } from '../types.js';
import { type Drafts } from './liveStyles.js';
export declare function PageStyles({ onPick, page }: {
    page: Document;
    onPick(el: HTMLElement): void;
}): React.JSX.Element;
interface EditorProps {
    source: EditorSource;
    page: Document;
    selector: string;
    onCode(): void;
    audit: UIElementAudit;
    onFix(edits: Drafts[string]): void;
    refresh(): void;
    original: boolean;
    onCompare(value: boolean): void;
    onChange(key?: string, value?: string): void;
    onHandoff?(css: string): void;
    onPick(el: HTMLElement): void;
}
export declare function StyleEditor({ source, onCode, audit, onFix, refresh: recheck, page: document, selector, original, onCompare, onChange, onHandoff, onPick }: EditorProps): React.JSX.Element;
export {};
//# sourceMappingURL=StyleEditor.d.ts.map