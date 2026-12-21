import React from 'react';
import type { EditorSource } from './sourceEditor.js';
export declare function ReplayEditor({ file, text, cursor, pause }: {
    file: string;
    text: string;
    cursor: number;
    pause: () => void;
}): React.JSX.Element;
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