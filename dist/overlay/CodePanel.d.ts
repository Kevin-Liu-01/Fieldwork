import React from 'react';
import { type MarkupSession } from './markup.js';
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
    page?: Document;
    selector: string;
    original: boolean;
    compare: (active: boolean) => void;
    session: MarkupSession;
    refreshHTML: () => void;
};
export declare function CodePanel({ source, el, page, selector, original, compare, session, refreshHTML }: Props): React.JSX.Element;
export {};
//# sourceMappingURL=CodePanel.d.ts.map