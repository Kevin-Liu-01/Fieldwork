export type Point = {
    x: number;
    y: number;
};
type Box = {
    left: number;
    top: number;
    width: number;
    height: number;
};
export declare function glide(from: Point, to: Point, progress: number): Point;
export declare function workPoint(box: Box, time: number): Point;
export {};
//# sourceMappingURL=cursorPath.d.ts.map