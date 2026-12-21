export declare function canvasSpace(page: Document): {
    point: (x: number, y: number) => {
        x: number;
        y: number;
    };
    bounds: (el: Element) => DOMRect | undefined;
    scale: number;
};
export declare function inkPoint(canvas: HTMLCanvasElement, x: number, y: number): {
    x: number;
    y: number;
};
export declare function pageViewport(page: Document): {
    width: number;
    height: number;
    scrollX: number;
    scrollY: number;
};
export declare function scrollCanvas(page: Document, x: number, y: number, dx: number, dy: number): void;
//# sourceMappingURL=canvasSpace.d.ts.map