import React from 'react';
import {Eyebrow, MaskLines} from '../components/Typography';
import {COLORS, FONT} from '../data/brand';
import {exploreScroll} from '../data/demo';
import {SCENES} from '../data/timeline';
import {clamp, ease, mix, prog} from '../lib/motion';
import {useT} from '../lib/time';
import {BigWord, ScenePhone} from './ScenePhone';

const PLACES = ['Maldives', 'Santorini', 'Kyoto'];

/** SCENE 03 — Destination discovery (12–20 s). */
export const ExploreScene: React.FC = () => {
  const t = useT();
  if (t < SCENES.explore.from - 0.05 || t >= SCENES.explore.to + 0.05) return null;

  const word = prog(t, 12.0, 13.2, ease.out) * (1 - prog(t, 19.0, 20.0, ease.inOut));
  const capOut = 18.9;
  // which destination the user is looking at, driven by the very same scroll as the phone
  const idx = clamp(exploreScroll(t) / 280, 0, 2);
  const listIn = prog(t, 14.2, 15.0, ease.out) * (1 - prog(t, 19.0, 19.5));

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <BigWord text="Discover" x={90 - (t - 12) * 24} y={220} size={600} color={COLORS.navy} opacity={0.045 * word} />

      <div style={{position: 'absolute', left: 150, top: 392, width: 600}}>
        <Eyebrow text="01 — DISCOVER" p={prog(t, 12.4, 13.1, ease.out) * (1 - prog(t, capOut, capOut + 0.5))} />
        <MaskLines
          t={t}
          start={12.7}
          stagger={0.15}
          dur={1.1}
          outStart={capOut}
          outDur={0.7}
          style={{marginTop: 36, fontFamily: FONT.serif, fontWeight: 400, fontSize: 98, lineHeight: '96px', color: COLORS.navy, letterSpacing: '-0.015em'}}
          lines={['Places worth', <em key="l" style={{color: COLORS.goldDeep}}>leaving for.</em>]}
        />
      </div>

      {/* destination index, in sync with the scroll */}
      <div style={{position: 'absolute', left: 1330, top: 410, opacity: listIn, transform: `translateX(${(1 - listIn) * 30}px)`}}>
        {PLACES.map((p, i) => {
          const on = clamp(1 - Math.abs(idx - i));
          return (
            <div key={p} style={{display: 'flex', alignItems: 'center', gap: 22, height: 86, opacity: mix(on, 0.24, 1)}}>
              <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 17, letterSpacing: '0.2em', color: COLORS.goldDeep, width: 40}}>0{i + 1}</span>
              <span style={{fontFamily: FONT.serif, fontWeight: 400, fontSize: 70, lineHeight: '70px', color: COLORS.navy, transform: `translateX(${on * 16}px)`}}>{p}</span>
              <span style={{width: 44 * on, height: 1.5, background: COLORS.gold}} />
            </div>
          );
        })}
      </div>

      <ScenePhone />
    </div>
  );
};
