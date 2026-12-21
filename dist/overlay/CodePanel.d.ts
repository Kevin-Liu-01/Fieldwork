import React from 'react';
import type { EditorSource } from './sourceEditor.js';
type Props = {
    source: EditorSource;
    el: HTMLElement | null;
    selector: string;
    original: boolean;
    compare: (active: boolean) => void;
};
export declare function CodePanel({ source, el, selector, original, compare }: Props): React.JSX.Element;
export {};
//# sourceMappingURL=CodePanel.d.ts.map