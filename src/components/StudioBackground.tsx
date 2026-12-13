import React from 'react';
import {COLORS} from '../data/brand';
import {darkness, phonePose, stageColor} from '../data/timeline';
import {ease, prog} from '../lib/motion';
import {useT} from '../lib/time';

/**
 * Cyclorama-style studio backdrop for scenes 02–05. Light ivory/sand through the
 * product story, easing to midnight navy for the confirmation. Fine gold orbit rings
 * (with one travelling point of light) sit behind the phone and move with parallax.
 */
export const StudioBackground: React.FC = () => {
  const t = useT();
  const d = darkness(t);
  const pose = phonePose(t);
  const base = stageColor(t);
  const cx = 960 + pose.x * 0.55;
  const cy = 540 + pose.y * 0.4;
  const ringsIn = prog(t, 5.2, 7.2, ease.out) * (1 - prog(t, 36.4, 37.2, ease.inOut));

  const angle = t * 0.32;
  const R = 650;
  const dot = {x: cx + Math.cos(angle) * R, y: cy + Math.sin(angle) * R * 0.46};

  return (
    <div style={{position: 'absolute', inset: 0, background: base, overflow: 'hidden'}}>
      {/* soft key light */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(1250px 820px at ${1180 - pose.x * 0.2}px 360px, rgba(255,255,255,${0.85 * (1 - d)}), rgba(255,255,255,0) 68%)`,
        }}
      />
      {/* floor falloff */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg, rgba(60,44,20,0) 55%, rgba(60,44,20,${0.1 * (1 - d)}) 100%)`,
        }}
      />
      {/* midnight glow + champagne bloom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: d,
          background: `radial-gradient(1000px 760px at ${cx}px ${cy}px, ${COLORS.navySoft}, rgba(16,29,43,0) 72%), radial-gradient(520px 520px at ${cx}px ${cy + 40}px, rgba(198,168,117,0.2), rgba(198,168,117,0) 70%)`,
        }}
      />
      {/* orbit rings */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: ringsIn}}>
        <ellipse cx={cx} cy={cy} rx={R} ry={R * 0.46} fill="none" stroke={COLORS.gold} strokeOpacity={0.3 + 0.1 * d} strokeWidth={1.3} />
        <ellipse cx={cx} cy={cy} rx={R * 0.74} ry={R * 0.34} fill="none" stroke={COLORS.gold} strokeOpacity={0.16 + 0.1 * d} strokeWidth={1} />
        <circle cx={dot.x} cy={dot.y} r={16} fill={COLORS.gold} opacity={0.22} />
        <circle cx={dot.x} cy={dot.y} r={5} fill={COLORS.goldLight} />
      </svg>
    </div>
  );
};
