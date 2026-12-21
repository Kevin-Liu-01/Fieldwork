import type { DrawingSnapshotIn } from '../protocol.js';
export interface Stroke {
    tool: 'pen' | 'box' | 'arrow';
    color: string;
    points: Array<{
        x: number;
        y: number;
    }>;
}
export declare function paint(ctx: CanvasRenderingContext2D, stroke: Stroke): void;
export declare function locate(stroke: Stroke, document?: Document): NonNullable<DrawingSnapshotIn['marks']>[number];
//# sourceMappingURL=marks.d.ts.map