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

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(maximum, Math.max(minimum, value));

const n = (value: number) => Math.round(value * 10) / 10;

/**
 * Generates viewport-relative bays with compatible command sequences between
 * disclosure states. The paths can therefore interpolate without normalizing
 * or replacing the entire viewport with an animated clip-path.
 */
export function buildFrameGeometry(
  viewportWidth: number,
  viewportHeight: number,
  state: FrameGeometryState
): FrameGeometry {
  const width = Math.max(320, viewportWidth);
  const height = Math.max(480, viewportHeight);
  const inset = 4;
  const top = 4;
  const headerBottom = width < 760 ? 48 : 54;
  const center = width / 2;
  const sidebarWidth = clamp(state.sidebarWidth, 300, 380);
  const sidebarLeft = state.sidebarOpen ? width - sidebarWidth - 12 : width - 12;
  const utilityLeft = width < 760
    ? width - 188
    : Math.max(center + 150, state.sidebarOpen ? sidebarLeft - 8 : width - 410);
  const titleHalf = width < 760 ? 0 : 112;
  const navRight = width < 760 ? Math.min(206, width - 172) : Math.min(292, center - 142);

  const navBay = [
    `M ${inset} ${top}`,
    `L ${n(navRight - 20)} ${top}`,
    `C ${n(navRight - 10)} ${top} ${n(navRight - 7)} ${n(headerBottom - 7)} ${n(navRight)} ${n(headerBottom)}`,
    `C ${n(navRight + 5)} ${n(headerBottom + 5)} ${n(navRight + 11)} ${n(headerBottom + 7)} ${n(navRight + 20)} ${n(headerBottom + 7)}`,
    `L 22 ${n(headerBottom + 7)}`,
    `C 12 ${n(headerBottom + 7)} ${inset} ${n(headerBottom - 1)} ${inset} ${n(headerBottom - 11)}`,
    'Z'
  ].join(' ');

  const titleBay = titleHalf === 0
    ? `M ${n(center)} ${top} L ${n(center)} ${top} C ${n(center)} ${top} ${n(center)} ${top} ${n(center)} ${top} C ${n(center)} ${top} ${n(center)} ${top} ${n(center)} ${top} L ${n(center)} ${top} C ${n(center)} ${top} ${n(center)} ${top} ${n(center)} ${top} Z`
    : [
        `M ${n(center - titleHalf - 26)} ${top}`,
        `L ${n(center + titleHalf + 26)} ${top}`,
        `C ${n(center + titleHalf + 15)} ${top} ${n(center + titleHalf + 10)} ${n(headerBottom - 8)} ${n(center + titleHalf)} ${n(headerBottom)}`,
        `C ${n(center + titleHalf - 5)} ${n(headerBottom + 4)} ${n(center + titleHalf - 10)} ${n(headerBottom + 6)} ${n(center + titleHalf - 20)} ${n(headerBottom + 6)}`,
        `L ${n(center - titleHalf + 20)} ${n(headerBottom + 6)}`,
        `C ${n(center - titleHalf + 10)} ${n(headerBottom + 6)} ${n(center - titleHalf + 5)} ${n(headerBottom + 4)} ${n(center - titleHalf)} ${n(headerBottom)}`,
        `C ${n(center - titleHalf - 10)} ${n(headerBottom - 8)} ${n(center - titleHalf - 15)} ${top} ${n(center - titleHalf - 26)} ${top}`,
        'Z'
      ].join(' ');

  const utilityBay = [
    `M ${n(utilityLeft + 22)} ${top}`,
    `L ${n(width - inset)} ${top}`,
    `L ${n(width - inset)} ${n(headerBottom + 17)}`,
    `C ${n(width - inset)} ${n(headerBottom + 28)} ${n(width - 12)} ${n(headerBottom + 34)} ${n(width - 22)} ${n(headerBottom + 34)}`,
    `L ${n(utilityLeft + 24)} ${n(headerBottom + 34)}`,
    `C ${n(utilityLeft + 14)} ${n(headerBottom + 34)} ${n(utilityLeft + 8)} ${n(headerBottom + 28)} ${n(utilityLeft + 4)} ${n(headerBottom + 19)}`,
    `L ${n(utilityLeft - 7)} ${n(headerBottom - 6)}`,
    `C ${n(utilityLeft - 11)} ${n(headerBottom - 15)} ${n(utilityLeft - 2)} ${top} ${n(utilityLeft + 22)} ${top}`,
    'Z'
  ].join(' ');

  const sidebarTop = headerBottom + 32;
  const sidebarBottom = height - 12;
  const sidebarVisibleLeft = state.sidebarOpen ? sidebarLeft : width - 8;
  const sidebarBay = [
    `M ${n(width - 4)} ${n(headerBottom + 16)}`,
    `L ${n(width - 4)} ${n(sidebarBottom)}`,
    `L ${n(sidebarVisibleLeft + 18)} ${n(sidebarBottom)}`,
    `C ${n(sidebarVisibleLeft + 8)} ${n(sidebarBottom)} ${n(sidebarVisibleLeft + 2)} ${n(sidebarBottom - 7)} ${n(sidebarVisibleLeft + 2)} ${n(sidebarBottom - 17)}`,
    `L ${n(sidebarVisibleLeft + 2)} ${n(sidebarTop + 18)}`,
    `C ${n(sidebarVisibleLeft + 2)} ${n(sidebarTop + 8)} ${n(sidebarVisibleLeft + 8)} ${n(sidebarTop + 2)} ${n(sidebarVisibleLeft + 18)} ${n(sidebarTop + 2)}`,
    `L ${n(width - 30)} ${n(sidebarTop + 2)}`,
    `C ${n(width - 19)} ${n(sidebarTop + 2)} ${n(width - 10)} ${n(sidebarTop - 7)} ${n(width - 10)} ${n(sidebarTop - 18)}`,
    `C ${n(width - 10)} ${n(sidebarTop - 27)} ${n(width - 7)} ${n(headerBottom + 20)} ${n(width - 4)} ${n(headerBottom + 16)}`,
    'Z'
  ].join(' ');

  const sidebarImpact = width < 760 ? 0 : state.sidebarOpen ? sidebarWidth : 0;
  const baseDockHalf = clamp((width - sidebarImpact) * 0.215, 195, 260);
  const dockHalf = state.chatExpanded && width >= 760
    ? Math.max(baseDockHalf, 246)
    : baseDockHalf;
  const dockCenter = (width - sidebarImpact) / 2;
  const dockTop = height - 62;
  const trayHalf = state.chatOpen ? (state.chatExpanded ? Math.min(236, dockHalf - 18) : 128) : 0;
  const trayHeight = state.chatOpen ? (state.chatExpanded ? Math.min(286, height * 0.35) : 34) : 0;
  const trayTop = dockTop - trayHeight;
  const shoulder = state.chatOpen ? 18 : 0;

  const bottomBay = [
    `M ${n(dockCenter - dockHalf)} ${n(height - inset)}`,
    `L ${n(dockCenter - dockHalf)} ${n(dockTop + 15)}`,
    `C ${n(dockCenter - dockHalf)} ${n(dockTop + 7)} ${n(dockCenter - dockHalf + 7)} ${n(dockTop)} ${n(dockCenter - dockHalf + 15)} ${n(dockTop)}`,
    `L ${n(dockCenter - trayHalf - shoulder)} ${n(dockTop)}`,
    `C ${n(dockCenter - trayHalf - 8)} ${n(dockTop)} ${n(dockCenter - trayHalf - 5)} ${n(trayTop + 7)} ${n(dockCenter - trayHalf)} ${n(trayTop + 3)}`,
    `C ${n(dockCenter - trayHalf + 3)} ${n(trayTop)} ${n(dockCenter - trayHalf + 8)} ${n(trayTop)} ${n(dockCenter - trayHalf + 16)} ${n(trayTop)}`,
    `L ${n(dockCenter + trayHalf - 16)} ${n(trayTop)}`,
    `C ${n(dockCenter + trayHalf - 8)} ${n(trayTop)} ${n(dockCenter + trayHalf - 3)} ${n(trayTop)} ${n(dockCenter + trayHalf)} ${n(trayTop + 3)}`,
    `C ${n(dockCenter + trayHalf + 5)} ${n(trayTop + 7)} ${n(dockCenter + trayHalf + 8)} ${n(dockTop)} ${n(dockCenter + trayHalf + shoulder)} ${n(dockTop)}`,
    `L ${n(dockCenter + dockHalf - 15)} ${n(dockTop)}`,
    `C ${n(dockCenter + dockHalf - 7)} ${n(dockTop)} ${n(dockCenter + dockHalf)} ${n(dockTop + 7)} ${n(dockCenter + dockHalf)} ${n(dockTop + 15)}`,
    `L ${n(dockCenter + dockHalf)} ${n(height - inset)}`,
    'Z'
  ].join(' ');

  return {
    width,
    height,
    navBay,
    titleBay,
    utilityBay,
    sidebarBay,
    bottomBay
  };
}
