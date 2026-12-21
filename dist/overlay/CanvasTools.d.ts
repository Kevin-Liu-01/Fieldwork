import React from 'react';
type Props = {
    page: Document;
    selected: string | null;
    highlight: boolean;
    panelOpen: boolean;
    picking: boolean;
    onSelect: (el: HTMLElement | null) => void;
    onAsk?: (el: HTMLElement) => void;
    onStyles: (el: HTMLElement) => void;
    onDraw: (el: HTMLElement) => void;
    onPreview: () => void;
    notice: (message: string) => void;
};
export declare function CanvasTools(props: Props): React.JSX.Element;
export {};
//# sourceMappingURL=CanvasTools.d.ts.map