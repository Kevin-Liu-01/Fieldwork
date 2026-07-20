import React from 'react';
interface FrameChassisProps {
    sidebarOpen: boolean;
    sidebarWidth: number;
    chatOpen: boolean;
    chatExpanded: boolean;
}
/**
 * The chassis is intentionally composed from bounded paint surfaces. A prior
 * viewport-sized SVG invalidated the host page's compositor when disclosure
 * state changed, even when its paths were not animated.
 */
export declare function FrameChassis({ sidebarOpen, sidebarWidth, chatOpen, chatExpanded }: FrameChassisProps): React.JSX.Element;
export {};
//# sourceMappingURL=FrameChassis.d.ts.map