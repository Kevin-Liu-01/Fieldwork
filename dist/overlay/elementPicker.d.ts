export interface PickedElement {
    element: HTMLElement;
    selector: string;
}
/** Build a short, reasonably-unique CSS selector for an element. */
export declare function cssSelectorFor(el: HTMLElement): string;
export declare class ElementPicker {
    private highlight;
    private label;
    private active;
    private onPick;
    private onCancel;
    constructor();
    start(onPick: (picked: PickedElement) => void, onCancel?: () => void): void;
    stop(): void;
    private targetAt;
    private handleMove;
    private handleClick;
    private handleKey;
}
//# sourceMappingURL=elementPicker.d.ts.map