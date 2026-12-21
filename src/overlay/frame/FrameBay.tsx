import React from 'react';

interface FrameBayProps {
  d: string;
  className: string;
  fill: string;
}

export function FrameBay({ d, className, fill }: FrameBayProps) {
  return (
    <path
      className={className}
      d={d}
      fill={fill}
      stroke="none"
      strokeWidth="0"
      vectorEffect="non-scaling-stroke"
    />
  );
}
