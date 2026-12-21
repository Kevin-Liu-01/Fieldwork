import React from 'react';
import { type Axis, type Dimensions } from './viewport.js';
export declare function IdeMark({ size }: {
    size?: number;
}): React.JSX.Element;
type RulerProps = Dimensions & {
    page: Document;
    scale: number;
    onResize: (axis: Axis, value: number, event?: React.PointerEvent) => void;
};
export declare function CanvasRulers({ page, width, height, scale, onResize }: RulerProps): React.JSX.Element;
export {};
//# sourceMappingURL=FrameChassis.d.ts.map