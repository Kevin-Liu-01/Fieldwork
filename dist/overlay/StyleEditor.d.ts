import React from 'react';
import { type Drafts } from './liveStyles.js';
export declare function PageStyles({ onPick, page }: {
    page: Document;
    onPick(el: HTMLElement): void;
}): React.JSX.Element;
interface EditorProps {
    page: Document;
    selector: string;
    drafts: Drafts;
    original: boolean;
    onCompare(value: boolean): void;
    onChange(key?: string, value?: string): void;
    onHandoff(css: string): void;
    onPick(el: HTMLElement): void;
}
export declare function StyleEditor({ page: document, selector, drafts, original, onCompare, onChange, onHandoff, onPick }: EditorProps): React.JSX.Element;
export {};
//# sourceMappingURL=StyleEditor.d.ts.map