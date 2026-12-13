import React from 'react';
import {LumiMark} from '../components/LumiLogo';
import {Smartphone} from '../components/Smartphone';
import {LightSweep} from '../components/Transition';
import {LetterReveal} from '../components/Typography';
import {BRAND, COLORS, FONT} from '../data/brand';
import {SCENES} from '../data/timeline';
import {ease, mix, prog, smooth} from '../lib/motion';
import {useT} from '../lib/time';
import {BookingScreen} from '../screens/BookingScreen';
import {ExploreScreen} from '../screens/ExploreScreen';
import {HomeScreen} from '../screens/HomeScreen';
import {BigWord} from './ScenePhone';

type Slot = {x: number; y: number; scale: number; rotY: number; delay: number; screen: React.ReactNode; phase: number};

const SLOTS: Slot[] = [
  {x: -430, y: -92, scale: 0.6, rotY: 25, delay: 0.3, phase: 0.0, screen: <HomeScreen t={99} />},
  {x: 0, y: -146, scale: 0.7, rotY: 0, delay: 0.0, phase: 1.3, screen: <ExploreScreen t={99} />},
  {x: 430, y: -92, scale: 0.6, rotY: -25, delay: 0.6, phase: 2.6, screen: <BookingScreen t={99} dates={1} guests={1} room={1} />},
];

/** SCENE 06 — Final presentation (37–45 s): three floating phones, logo reveal, fade to black. */
export const FinalScene: React.FC = () => {
  const t = useT();
  if (t < SCENES.final.from) return null;

  const bg = prog(t, 36.3, 37.0, ease.inOut);
  const sway = Math.sin((t - 37) * 0.62) * 9; // slow, synchronized rotation
  const settle = prog(t, 39.6, 41.2, ease.inOut);
  const ringsIn = prog(t, 37.0, 39.0, ease.out);
  const angle = t * 0.3;

  const markP = prog(t, 39.9, 41.1, ease.inOut);
  const tagP = prog(t, 41.5, 42.4, ease.out);
  const subP = prog(t, 42.1, 43.0, ease.out);
  const discP = prog(t, 42.6, 43.4);

  return (
    <div style={{position: 'absolute', inset: 0, opacity: bg}}>
      <div style={{position: 'absolute', inset: 0, background: COLORS.navy}} />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1100px 760px at 50% 38%, ${COLORS.navySoft}, rgba(16,29,43,0) 72%)`}} />
      {/* champagne light accents */}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(520px 420px at 22% 46%, rgba(198,168,117,0.2), rgba(198,168,117,0) 70%), radial-gradient(520px 420px at 78% 46%, rgba(198,168,117,0.2), rgba(198,168,117,0) 70%), radial-gradient(640px 360px at 50% 28%, rgba(198,168,117,0.16), rgba(198,168,117,0) 70%)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: ringsIn}}>
        <ellipse cx={960} cy={420} rx={760} ry={300} fill="none" stroke={COLORS.gold} strokeOpacity={0.3} strokeWidth={1.2} />
        <ellipse cx={960} cy={420} rx={560} ry={220} fill="none" stroke={COLORS.gold} strokeOpacity={0.18} strokeWidth={1} />
        <circle cx={960 + Math.cos(angle) * 760} cy={420 + Math.sin(angle) * 300} r={16} fill={COLORS.gold} opacity={0.25} />
        <circle cx={960 + Math.cos(angle) * 760} cy={420 + Math.sin(angle) * 300} r={5} fill={COLORS.goldLight} />
      </svg>

      <BigWord text="LUMI" x={150 - (t - 37) * 10} y={90} size={620} color={COLORS.ivory} opacity={0.045 * prog(t, 37.6, 39.4, ease.out) * (1 - prog(t, 41.0, 42.2, ease.inOut) * 0.7)} />
      <LightSweep p={prog(t, 38.2, 40.0, ease.inOut)} opacity={0.2} />

      {SLOTS.map((s, i) => {
        const rise = prog(t, 36.7 + s.delay, 38.3 + s.delay, ease.silk);
        const bob = Math.sin(t * 0.8 + s.phase) * 9;
        return (
          <Smartphone
            key={i}
            shadow={0.55}
            floor={70}
            shadowTint="0,0,0"
            pose={{
              x: s.x,
              y: s.y + (1 - rise) * 520 + bob - settle * 18,
              scale: s.scale * (0.9 + 0.1 * rise) * (1 + 0.03 * settle),
              rotX: mix(rise, 18, 3),
              rotY: s.rotY * mix(rise, 1.6, 1) + sway,
              rotZ: mix(rise, i === 1 ? 0 : (i === 0 ? -6 : 6), 0),
              opacity: prog(t, 36.7 + s.delay, 37.5 + s.delay),
              screenOn: 1,
            }}
          >
            {s.screen}
          </Smartphone>
        );
      })}

      {/* closing lock-up */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 742, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{opacity: markP, transform: `translateY(${(1 - markP) * 12}px)`}}>
          <LumiMark size={58} color={COLORS.gold} draw={markP} strokeWidth={1.6} />
        </div>
        <LetterReveal
          text="LUMI."
          t={t}
          start={40.35}
          stagger={0.12}
          dur={1.0}
          trackFrom={0.8}
          trackTo={0.38}
          trackDur={2.0}
          style={{marginTop: 10, fontFamily: FONT.serif, fontWeight: 300, fontSize: 104, lineHeight: '100px', color: COLORS.ivory}}
        />
        <div style={{marginTop: 20, fontFamily: FONT.sans, fontWeight: 700, fontSize: 21, letterSpacing: '0.52em', paddingLeft: '0.52em', color: COLORS.gold, opacity: tagP, transform: `translateY(${(1 - tagP) * 14}px)`}}>
          {BRAND.tagline}
        </div>
        <div style={{marginTop: 16, fontFamily: FONT.sans, fontWeight: 500, fontSize: 17, letterSpacing: '0.4em', paddingLeft: '0.4em', color: 'rgba(246,242,234,0.7)', opacity: subP, transform: `translateY(${(1 - subP) * 12}px)`}}>
          {BRAND.closing}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', fontFamily: FONT.sans, fontWeight: 500, fontSize: 12.5, letterSpacing: '0.12em', color: 'rgba(246,242,234,0.42)', opacity: discP}}>
        {BRAND.disclaimer}
      </div>
    </div>
  );
};
