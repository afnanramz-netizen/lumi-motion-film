import React from 'react';
import {COLORS} from '../data/brand';
import {ease, prog} from '../lib/motion';

type CircleRevealProps = {
  t: number;
  start: number;
  end: number;
  center: [number, number];
  /** radius (px) that fully covers the 1920×1080 stage from `center` */
  maxRadius?: number;
  children: React.ReactNode;
};

/**
 * Iris reveal with a champagne-gold rim: the next scene opens through an expanding
 * circle. Returns null before `start`; after `end` it is a plain pass-through.
 */
export const CircleReveal: React.FC<CircleRevealProps> = ({t, start, end, center, maxRadius = 2300, children}) => {
  if (t < start) return null;
  const p = prog(t, start, end, ease.silk);
  const done = t >= end;
  const r = p * maxRadius;
  const [cx, cy] = center;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: done ? undefined : `circle(${r}px at ${cx}px ${cy}px)`,
        }}
      >
        {children}
      </div>
      {!done && r > 4 && (
        <div
          style={{
            position: 'absolute',
            left: cx - r,
            top: cy - r,
            width: r * 2,
            height: r * 2,
            borderRadius: '50%',
            border: `${2.5 * (1 - p * 0.6)}px solid ${COLORS.goldLight}`,
            boxShadow: `0 0 ${60 * (1 - p)}px ${COLORS.gold}, inset 0 0 ${40 * (1 - p)}px rgba(198,168,117,0.55)`,
            opacity: 1 - p * p,
            pointerEvents: 'none',
          }}
        />
      )}
    </>
  );
};

/** Diagonal soft light sweep (champagne), driven by progress 0→1. Screen-blended. */
export const LightSweep: React.FC<{p: number; angle?: number; opacity?: number; color?: string; width?: number}> = ({
  p,
  angle = 18,
  opacity = 0.5,
  color = '#F4E6C2',
  width = 520,
}) => {
  if (p <= 0 || p >= 1) return null;
  const x = -width + p * (1920 + width * 2);
  const fade = Math.sin(p * Math.PI);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: -300,
        width,
        height: 1700,
        transform: `rotate(${angle}deg)`,
        background: `linear-gradient(90deg, transparent, ${color} 50%, transparent)`,
        opacity: opacity * fade,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
        filter: 'blur(18px)',
      }}
    />
  );
};

/** Plain full-frame colour overlay (used for the final fade to black). */
export const Veil: React.FC<{opacity: number; color?: string}> = ({opacity, color = '#000'}) =>
  opacity <= 0 ? null : (
    <div style={{position: 'absolute', inset: 0, background: color, opacity, pointerEvents: 'none'}} />
  );
