import React from 'react';
import { FrameBay } from './FrameBay.js';

interface FrameChassisProps {
  sidebarOpen: boolean;
  sidebarWidth: number;
  chatOpen: boolean;
  chatExpanded: boolean;
}

interface LocalBayProps {
  className: string;
  viewBox: string;
  d: string;
  edgeD?: string;
  deep?: boolean;
}

function LocalBay({ className, viewBox, d, edgeD, deep = false }: LocalBayProps) {
  return (
    <svg className={`dide-local-bay ${className}`} viewBox={viewBox} preserveAspectRatio="none">
      <FrameBay
        d={d}
        className="dide-frame-bay"
        fill={deep ? 'url(#dide-frame-metal-deep)' : 'url(#dide-frame-metal)'}
      />
      {edgeD && <path className="dide-frame-edge-line" d={edgeD} />}
    </svg>
  );
}

/**
 * The chassis is intentionally composed from bounded paint surfaces. A prior
 * viewport-sized SVG invalidated the host page's compositor when disclosure
 * state changed, even when its paths were not animated.
 */
export function FrameChassis({
  sidebarOpen,
  sidebarWidth,
  chatOpen,
  chatExpanded
}: FrameChassisProps) {
  const utilityEdge = sidebarOpen
    ? 'M 20 1 L 250 1 L 250 41 L 30 41 C 18 41 11 35 10 26 L 6 17 C 3 7 9 1 20 1'
    : 'M 20 1 L 250 1 L 250 41 L 30 41 C 18 41 11 35 10 26 L 6 17 C 3 7 9 1 20 1';

  return (
    <div
      className="dide-frame-chassis"
      data-sidebar-open={sidebarOpen}
      data-chat-open={chatOpen}
      data-chat-expanded={chatExpanded}
      style={{ '--dide-frame-sidebar-width': `${sidebarWidth}px` } as React.CSSProperties}
      aria-hidden="true"
    >
      <svg className="dide-frame-defs" width="0" height="0">
        <defs>
          <linearGradient id="dide-frame-metal" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="var(--dide-chassis-metal-high)" />
            <stop offset="0.46" stopColor="var(--dide-chassis-metal-mid)" />
            <stop offset="1" stopColor="var(--dide-chassis-metal-low)" />
          </linearGradient>
          <linearGradient id="dide-frame-metal-deep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--dide-chassis-metal-high)" />
            <stop offset="0.46" stopColor="var(--dide-chassis-metal-mid)" />
            <stop offset="1" stopColor="var(--dide-chassis-metal-low)" />
          </linearGradient>
        </defs>
      </svg>

      <div className="dide-frame-ring">
        <span className="dide-chassis-rail dide-chassis-rail-top" />
        <span className="dide-chassis-rail dide-chassis-rail-right" />
        <span className="dide-chassis-rail dide-chassis-rail-bottom" />
        <span className="dide-chassis-rail dide-chassis-rail-left" />
      </div>

      <LocalBay
        className="dide-local-bay-nav"
        viewBox="0 0 286 50"
        d="M 0 0 L 286 0 C 274 0 268 7 264 18 L 256 36 C 252 45 245 50 234 50 L 18 50 C 7 50 0 42 0 31 Z"
        edgeD="M 286 1 C 274 1 268 7 264 18 L 256 36 C 252 45 245 49 234 49 L 18 49 C 7 49 1 42 1 31"
      />
      <LocalBay
        className="dide-local-bay-title"
        viewBox="0 0 236 46"
        d="M 0 0 L 236 0 C 224 0 219 27 211 38 C 206 44 199 46 189 46 L 47 46 C 37 46 30 44 25 38 C 17 27 12 0 0 0 Z"
        edgeD="M 236 1 C 224 1 219 27 211 38 C 206 44 199 45 189 45 L 47 45 C 37 45 30 44 25 38 C 17 27 12 1 0 1"
      />
      <LocalBay
        className="dide-local-bay-utility"
        viewBox="0 0 250 42"
        d="M 20 0 L 250 0 L 250 42 L 30 42 C 18 42 11 36 10 26 L 6 17 C 3 7 9 0 20 0 Z"
        edgeD={utilityEdge}
      />

      {sidebarOpen && (
        <LocalBay
          className="dide-local-bay-sidebar"
          viewBox="0 0 360 1000"
          d="M 38 0 L 360 0 L 360 1000 L 30 1000 C 14 1000 4 990 4 974 L 4 46 C 4 30 12 19 27 13 C 18 10 20 0 38 0 Z"
          edgeD="M 38 1 C 20 1 18 10 27 13 C 12 19 5 30 5 46 L 5 974 C 5 990 14 999 30 999"
          deep
        />
      )}

      {chatOpen && (
        <LocalBay
          className="dide-local-bay-conversation"
          viewBox="0 0 500 1000"
          d="M 24 0 L 476 0 C 489 0 500 11 500 24 L 500 1000 L 0 1000 L 0 24 C 0 11 11 0 24 0 Z"
          edgeD="M 1 999 L 1 24 C 1 11 11 1 24 1 L 476 1 C 489 1 499 11 499 24 L 499 999"
          deep
        />
      )}
      <LocalBay
        className="dide-local-bay-dock"
        viewBox="0 0 500 62"
        d="M 32 0 L 468 0 C 480 0 486 6 491 17 L 500 38 L 500 62 L 0 62 L 0 38 L 9 17 C 14 6 20 0 32 0 Z"
        edgeD="M 1 61 L 1 38 L 9 17 C 14 6 20 1 32 1 L 468 1 C 480 1 486 6 491 17 L 499 38 L 499 61"
        deep
      />
    </div>
  );
}
