import React from 'react';
import {COLORS, FONT} from '../data/brand';
import {ease, mix, prog} from '../lib/motion';

type MaskLinesProps = {
  lines: React.ReactNode[];
  t: number;
  start: number;
  stagger?: number;
  dur?: number;
  /** when set, lines lift away upward starting here */
  outStart?: number;
  outDur?: number;
  style?: React.CSSProperties;
  align?: 'left' | 'center' | 'right';
};

/**
 * Editorial line reveal: every line rises out of its own mask. This is the
 * workhorse "sophisticated text transition" — no opacity-only fades.
 */
export const MaskLines: React.FC<MaskLinesProps> = ({
  lines,
  t,
  start,
  stagger = 0.12,
  dur = 1,
  outStart,
  outDur = 0.6,
  style,
  align = 'left',
}) => (
  <div style={{textAlign: align, ...style}}>
    {lines.map((line, i) => {
      const pIn = prog(t, start + i * stagger, start + i * stagger + dur, ease.out);
      const pOut = outStart == null ? 0 : prog(t, outStart + i * stagger * 0.6, outStart + i * stagger * 0.6 + outDur, ease.in);
      const y = (1 - pIn) * 108 - pOut * 108;
      return (
        <div
          key={i}
          style={{
            overflow: 'hidden',
            paddingTop: '0.1em',
            paddingBottom: '0.16em',
            marginTop: '-0.1em',
            marginBottom: '-0.16em',
          }}
        >
          <div
            style={{
              transform: `translateY(${y}%)`,
              opacity: Math.min(1, pIn * 2.2) * (1 - pOut),
              willChange: 'transform',
            }}
          >
            {line}
          </div>
        </div>
      );
    })}
  </div>
);

type LetterRevealProps = {
  text: string;
  t: number;
  start: number;
  stagger?: number;
  dur?: number;
  trackFrom?: number;
  trackTo?: number;
  trackDur?: number;
  style?: React.CSSProperties;
};

/** Letter-by-letter reveal with tracking that tightens as the word lands. */
export const LetterReveal: React.FC<LetterRevealProps> = ({
  text,
  t,
  start,
  stagger = 0.11,
  dur = 1.1,
  trackFrom = 0.9,
  trackTo = 0.42,
  trackDur = 2.2,
  style,
}) => {
  const track = mix(prog(t, start, start + trackDur, ease.out), trackFrom, trackTo);
  return (
    <div style={{display: 'inline-block', letterSpacing: `${track}em`, paddingLeft: `${track}em`, whiteSpace: 'nowrap', ...style}}>
      {text.split('').map((ch, i) => {
        const p = prog(t, start + i * stagger, start + i * stagger + dur, ease.out);
        return (
          <span
            key={i}
            style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.12em', marginBottom: '-0.12em'}}
          >
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${(1 - p) * 112}%)`,
                filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined,
                opacity: Math.min(1, p * 2),
              }}
            >
              {ch}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/** Small tracked sans label with an optional gold rule ("01 — DISCOVER"). */
export const Eyebrow: React.FC<{
  text: string;
  p?: number;
  color?: string;
  size?: number;
  rule?: boolean;
  style?: React.CSSProperties;
}> = ({text, p = 1, color = COLORS.gold, size = 17, rule = true, style}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      fontFamily: FONT.sans,
      fontWeight: 600,
      fontSize: size,
      letterSpacing: '0.34em',
      color,
      opacity: p,
      transform: `translateX(${(1 - p) * -24}px)`,
      ...style,
    }}
  >
    {rule && <span style={{display: 'block', width: 56 * p, height: 1.5, background: color}} />}
    <span>{text}</span>
  </div>
);

/** Opacity + rise helper driven by a 0–1 progress. */
export const Rise: React.FC<{p: number; dy?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  p,
  dy = 28,
  children,
  style,
}) => (
  <div style={{opacity: p, transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>
);
