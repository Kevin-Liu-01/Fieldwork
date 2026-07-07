/**
 * DrawingCanvas: Annotation and drawing with element selection
 *
 * Features:
 * - Freehand drawing with color picker
 * - Element selection/highlighting (rectangular box)
 * - Undo/clear
 * - Export as image
 * - Overlay on top of entire UI
 */
import React from 'react';
interface DrawingCanvasProps {
    isActive: boolean;
    onClose: () => void;
    onSaveDrawing?: (image: string, bounds: DOMRect) => void;
}
export declare function DrawingCanvas({ isActive, onClose, onSaveDrawing }: DrawingCanvasProps): React.JSX.Element | null;
export {};
//# sourceMappingURL=DrawingCanvas.d.ts.map