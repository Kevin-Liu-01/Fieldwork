/**
 * FrameOverlay: Full-screen frame with floating controls
 * Wraps the entire UI with a clean border and control edge
 *
 * Architecture:
 * - Frame edge at viewport boundary (1px clean line)
 * - Floating toolbar with icon controls (top-right, top-left, bottom-right)
 * - Panel docks from edge on demand
 * - Command palette (cmdk) for quick actions
 * - Toast notifications (Sonner)
 * - Inspector panel (Leva-style) for real-time adjustments
 */
import React from 'react';
interface FrameOverlayProps {
    isEnabled: boolean;
    onToggle: (enabled: boolean) => void;
    isDocked: boolean;
    onDockToggle: (docked: boolean) => void;
    children?: React.ReactNode;
}
export declare function FrameOverlay({ isEnabled, onToggle, isDocked, onDockToggle, children }: FrameOverlayProps): React.JSX.Element;
export {};
//# sourceMappingURL=FrameOverlay.d.ts.map