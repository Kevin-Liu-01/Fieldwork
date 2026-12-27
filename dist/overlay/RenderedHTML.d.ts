import React from 'react';
import { type HighlightStyle } from '@codemirror/language';
import { type MarkupSession } from './markup.js';
import type { HTMLSource } from './sourceEditor.js';
type Props = {
    warning?: string;
    destination?: string;
    changes?: Record<string, string | number>;
    el: HTMLElement;
    colors: HighlightStyle;
    session: MarkupSession;
    target: string;
    file?: HTMLSource;
    refresh: () => void;
    save: () => Promise<void>;
    saved: boolean;
    disabled: boolean;
};
export declare function RenderedHTML(props: Props): React.JSX.Element;
export {};
//# sourceMappingURL=RenderedHTML.d.ts.map