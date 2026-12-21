export type Axis = 'width' | 'height';
export type Dimensions = Record<Axis, number>;
export type Viewport = 'desktop' | 'tablet' | 'mobile' | Dimensions;
export declare const limits: {
    min: number;
    max: number;
};
export declare function viewportSize(viewport: Viewport, [width, height]: number[]): Dimensions;
export declare function fitScale(size: Dimensions, [width, height]: number[]): number;
export declare function clampSize(value: number): number;
export declare function rulerValue(start: number, delta: number, scale: number, centered: boolean): number;
//# sourceMappingURL=viewport.d.ts.map