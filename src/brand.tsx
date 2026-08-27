import React from 'react';

export interface FieldworkMarkProps {
  className?: string;
  title?: string;
}

/** The Fieldwork mark combines an F, a bounded field, and a survey datum. */
export function FieldworkMark({ className, title }: FieldworkMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect className="fieldwork-mark-field" x="2.5" y="2.5" width="27" height="27" rx="8" />
      <path className="fieldwork-mark-letter" d="M9.5 23.5V10.5A2.5 2.5 0 0 1 12 8h11M9.5 15.5h10" />
      <circle className="fieldwork-mark-datum" cx="23.5" cy="23.5" r="2.5" />
    </svg>
  );
}
