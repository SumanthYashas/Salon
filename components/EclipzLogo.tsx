import React from 'react';

interface EclipzLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showSubtitle?: boolean;
}

export function EclipzLogo({
  variant = 'dark',
  className = 'h-10 w-auto',
  showSubtitle = true,
}: EclipzLogoProps) {
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#0A0A0A';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={showSubtitle ? '0 0 424 128' : '0 0 424 96'}
      fill="none"
      shapeRendering="geometricPrecision"
      className={className}
      role="img"
      aria-label="Eclipz Family Salon and Spa"
    >
      {/* Crisp Comb-shaped E — generous tooth spacing & heavier uniform strokes for subpixel clarity */}
      <path
        d="M14 13 C14 9 17 7 21 7.5 L68 12.5 C71.5 13 71.5 18 68 18.5 L34 18.5 L34 26 L61 26 C64 26 64 31 61 31 L34 31 L34 38.5 L61 38.5 C64 38.5 64 43.5 61 43.5 L34 43.5 L34 45.5 L68 45.5 C71.5 45.5 71.5 50.5 68 50.5 L34 50.5 L34 57.5 L61 57.5 C64 57.5 64 62.5 61 62.5 L34 62.5 L34 70 L61 70 C64 70 64 75 61 75 L34 75 L34 77.5 L68 77.5 C71.5 78 71.5 83 68 83.5 L21 88.5 C17 89 14 87 14 83 Z"
        stroke={strokeColor}
        strokeWidth="3.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* C */}
      <path
        d="M150 22 C140.5 12.5 127 9.5 113.5 13 C94 18 82.5 34 82.5 48.5 C82.5 64.5 95 79.5 114.5 83.5 C128 86 141 82 150.5 72.5"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* L (double-line architectural stem) */}
      <path
        d="M172 11.5 L172 84.5 L226 84.5"
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M182 11.5 L182 75.5"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* I */}
      <path
        d="M248 11.5 L248 84.5"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* P (double-line stem + crisp bowl) */}
      <path
        d="M276 84.5 L276 11.5 L312 11.5 C329 11.5 339.5 20 339.5 33 C339.5 46 329 54.5 312 54.5 L276 54.5"
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M286 20 L286 84.5"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Z (crisp double diagonal) */}
      <path
        d="M354 11.5 L410 11.5 L354 84.5 L410 84.5"
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M409 23 L364 84.5"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {showSubtitle && (
        <text
          x="212"
          y="116"
          textAnchor="middle"
          fill={strokeColor}
          fontFamily="var(--font-outfit), sans-serif"
          fontSize="15"
          fontWeight="500"
          letterSpacing="5.6"
        >
          FAMILY SALON AND SPA
        </text>
      )}
    </svg>
  );
}
