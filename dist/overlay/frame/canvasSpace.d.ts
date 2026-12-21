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
//# sourceMappingURL=canvasSpace.d.ts.map