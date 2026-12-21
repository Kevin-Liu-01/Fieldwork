export interface FrameGeometryState {
    sidebarOpen: boolean;
    sidebarWidth: number;
    chatOpen: boolean;
    chatExpanded: boolean;
}
export interface FrameGeometry {
    width: number;
    height: number;
    navBay: string;
    titleBay: string;
    utilityBay: string;
    sidebarBay: string;
    bottomBay: string;
}
/**
 * Generates viewport-relative bays with compatible command sequences between
 * disclosure states. The paths can therefore interpolate without normalizing
 * or replacing the entire viewport with an animated clip-path.
 */
export declare function buildFrameGeometry(viewportWidth: number, viewportHeight: number, state: FrameGeometryState): FrameGeometry;
//# sourceMappingURL=frameGeometry.d.ts.map