import React from 'react';
import {LightSweep} from '../components/Transition';
import {Eyebrow, MaskLines} from '../components/Typography';
import {BRAND, COLORS, FONT} from '../data/brand';
import {SCENES} from '../data/timeline';
import {ease, prog} from '../lib/motion';
import {useT} from '../lib/time';
import {BigWord, ScenePhone} from './ScenePhone';

/** SCENE 05 — Booking confirmation (29–37 s): "YOUR ESCAPE AWAITS." */
export const ConfirmationScene: React.FC = () => {
  const t = useT();
  if (t < SCENES.confirm.from - 0.05 || t >= SCENES.confirm.to) return null;

  const out = 36.15;
  const detail = prog(t, 33.6, 34.5, ease.out) * (1 - prog(t, out, out + 0.5));
  const rule = prog(t, 33.0, 33.9, ease.inOut);

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <BigWord text="Escape" x={940 - (t - 30) * 14} y={250} size={560} color={COLORS.ivory} opacity={0.035 * prog(t, 31.0, 32.5, ease.out) * (1 - prog(t, out, out + 0.8))} />
      <LightSweep p={prog(t, 31.0, 32.6, ease.inOut)} opacity={0.22} />

      <div style={{position: 'absolute', left: 1010, top: 328, width: 820}}>
        <Eyebrow text="BOOKING CONFIRMED" color={COLORS.gold} p={prog(t, 31.6, 32.3, ease.out) * (1 - prog(t, out, out + 0.5))} />
        <MaskLines
          t={t}
          start={32.0}
          stagger={0.2}
          dur={1.3}
          outStart={out}
          outDur={0.7}
          style={{marginTop: 40, fontFamily: FONT.serif, fontWeight: 300, fontSize: 150, lineHeight: '140px', color: COLORS.ivory, letterSpacing: '0.005em'}}
          lines={['YOUR ESCAPE', <span key="a" style={{color: COLORS.gold}}>AWAITS.</span>]}
        />
        <div style={{marginTop: 54, width: 420 * rule * (1 - prog(t, out, out + 0.4)), height: 1.5, background: `linear-gradient(90deg, ${COLORS.gold}, transparent)`}} />
        <div style={{marginTop: 32, opacity: detail, transform: `translateY(${(1 - detail) * 18}px)`, display: 'flex', alignItems: 'center', gap: 30}}>
          <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 24, letterSpacing: '0.3em', color: COLORS.gold}}>{BRAND.bookingRef}</span>
          <span style={{width: 1, height: 28, background: 'rgba(246,242,234,0.3)'}} />
          <span style={{fontFamily: FONT.sans, fontWeight: 500, fontSize: 24, letterSpacing: '0.04em', color: 'rgba(246,242,234,0.72)'}}>Maldives · 15–22 March 2027</span>
        </div>
      </div>

      <ScenePhone shadowTint="0,0,0" shadow={0.9} />
    </div>
  );
};
