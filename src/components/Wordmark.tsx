import React from "react";

interface WordmarkProps {
  className?: string;
}

/**
 * Architectural ultra-condensed vertical stencil wordmark inspired by Central's emblem.
 * Renders "ESENCIA O" with razor-thin geometric verticals and a minimalist open O.
 */
export function Wordmark({ className = "h-7 w-auto" }: WordmarkProps) {
  return (
    <svg
      viewBox="0 0 218 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ESENCIA O"
      role="img"
    >
      {/* E */}
      <path
        d="M3 3H15M3 22.5H12.5M3 43H15M3 3V19M3 26V43"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      {/* S */}
      <path
        d="M36 6C36 4.2 34.4 3 31.5 3H27C24.2 3 22.5 4.5 22.5 7.5V16.5C22.5 19.5 24.5 21 27.5 22L31.5 23.4C34.5 24.5 36.2 26 36.2 29V38.5C36.2 41.5 34.2 43 31.2 43H26.8C23.8 43 22.2 41.5 22.2 39"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      {/* E */}
      <path
        d="M45 3H57M45 22.5H54.5M45 43H57M45 3V19M45 26V43"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      {/* N */}
      <path
        d="M66 43V3L80 43V3"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* C */}
      <path
        d="M103 8V6.5C103 4.3 101.2 3 98.5 3H94.2C91.3 3 89.5 4.8 89.5 8V38C89.5 41.2 91.3 43 94.2 43H98.5C101.2 43 103 41.7 103 39.5V38"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      {/* I */}
      <path
        d="M113.5 3V43"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      {/* A */}
      <path
        d="M123.5 43L131.5 3L139.5 43M126.8 29.5H136.2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Subtle botanical dot divider */}
      <circle cx="155" cy="23" r="1.4" fill="currentColor" opacity="0.7" />
      {/* O - elongated architectural capsule */}
      <rect
        x="170"
        y="3"
        width="17"
        height="40"
        rx="8.5"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      {/* Subtle inner organic vertical hairline inside O */}
      <path
        d="M178.5 13V33"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.45"
      />
    </svg>
  );
}
