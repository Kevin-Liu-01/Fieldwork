import React from 'react';

interface ConcaveCornerProps {
  className?: string;
  side: 'left' | 'right';
}

/**
 * A compact quarter-turn used where a material bay rejoins the outer rail.
 * It is intentionally a Bézier curve rather than another rectangular border.
 */
export function ConcaveCorner({ className = '', side }: ConcaveCornerProps) {
  return (
    <svg
      className={`dide-concave-corner ${className}`}
      data-side={side}
      viewBox="0 0 18 18"
      aria-hidden="true"
    >
      <path
        d="M0 0H18V18C18 8.06 9.94 0 0 0Z"
        fill="rgba(229, 232, 232, 0.9)"
        stroke="rgba(17, 20, 24, 0.25)"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

