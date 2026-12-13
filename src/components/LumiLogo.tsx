import React from 'react';
import {COLORS, FONT} from '../data/brand';

/**
 * The LUMI mark: a sun rising from a horizon line inside a fine circle
 * ("lumi" = light). `draw` (0→1) strokes it on, for the logo reveal.
 */
export const LumiMark: React.FC<{size?: number; color?: string; draw?: number; strokeWidth?: number}> = ({
  size = 64,
  color = COLORS.gold,
  draw = 1,
  strokeWidth = 1.6,
}) => {
  const len = (r: number) => Math.PI * 2 * r;
  const ring = len(30);
  const sunArc = Math.PI * 12; // half circle r=12
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={{display: 'block'}}>
      <circle
        cx="32"
        cy="32"
        r="30"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={ring}
        strokeDashoffset={ring * (1 - Math.min(1, draw * 1.25))}
        transform="rotate(-90 32 32)"
      />
      <path
        d="M20 38a12 12 0 0 1 24 0"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={sunArc}
        strokeDashoffset={sunArc * (1 - Math.max(0, Math.min(1, (draw - 0.25) * 1.5)))}
      />
      <path
        d="M14 38h36"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray="36"
        strokeDashoffset={36 * (1 - Math.max(0, Math.min(1, (draw - 0.45) * 1.8)))}
      />
      <path
        d="M22 44.5h20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={0.55}
        strokeDasharray="20"
        strokeDashoffset={20 * (1 - Math.max(0, Math.min(1, (draw - 0.6) * 2.4)))}
      />
    </svg>
  );
};

/** Small wordmark used inside the app UI. */
export const LumiWordmark: React.FC<{size?: number; color?: string; spacing?: number}> = ({
  size = 22,
  color = COLORS.navy,
  spacing = 0.42,
}) => (
  <span
    style={{
      fontFamily: FONT.serif,
      fontWeight: 500,
      fontSize: size,
      letterSpacing: `${spacing}em`,
      color,
      lineHeight: 1,
      paddingLeft: `${spacing}em`,
    }}
  >
    LUMI
  </span>
);
