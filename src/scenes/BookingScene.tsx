import React from 'react';
import {GlassChip} from '../components/GlassChip';
import {Float3D} from '../components/Smartphone';
import {Eyebrow, MaskLines} from '../components/Typography';
import {COLORS, FONT} from '../data/brand';
import {SCENES} from '../data/timeline';
import {ease, prog} from '../lib/motion';
import {useT} from '../lib/time';
import {BigWord, ScenePhone} from './ScenePhone';

const Caption: React.FC<{t: number; start: number; end: number; eyebrow: string; lines: React.ReactNode[]}> = ({t, start, end, eyebrow, lines}) => {
  if (t < start - 0.1 || t > end + 1.2) return null;
  return (
    <div style={{position: 'absolute', left: 150, top: 392, width: 600}}>
      <Eyebrow text={eyebrow} p={prog(t, start, start + 0.7, ease.out) * (1 - prog(t, end, end + 0.5))} />
      <MaskLines
        t={t}
        start={start + 0.3}
        stagger={0.15}
        dur={1.1}
        outStart={end}
        outDur={0.7}
        style={{marginTop: 36, fontFamily: FONT.serif, fontWeight: 400, fontSize: 98, lineHeight: '96px', color: COLORS.navy, letterSpacing: '-0.015em'}}
        lines={lines}
      />
    </div>
  );
};

/** SCENE 04 — Hotel discovery and booking (20–29 s). */
export const BookingScene: React.FC = () => {
  const t = useT();
  if (t < SCENES.booking.from - 0.05 || t >= SCENES.booking.to + 0.05) return null;

  const chip = (start: number, end: number) => prog(t, start, start + 0.9, ease.out) * (1 - prog(t, end, end + 0.6, ease.in));
  const word1 = prog(t, 20.0, 21.2, ease.out) * (1 - prog(t, 25.4, 26.4, ease.inOut));
  const word2 = prog(t, 26.0, 27.2, ease.out) * (1 - prog(t, 28.6, 29.2, ease.inOut));

  const world = (
    <>
      <Float3D x={338} y={-190} z={130} scale={0.8 + 0.2 * chip(23.4, 25.6)} opacity={chip(23.4, 25.6)}>
        <GlassChip icon="bed" title="€1,480 / night" sub="Overwater Villa" />
      </Float3D>
      <Float3D x={350} y={30} z={190} scale={0.8 + 0.2 * chip(23.8, 25.8)} opacity={chip(23.8, 25.8)}>
        <GlassChip icon="star" title="5.0 · 1,284 reviews" sub="Guests' favourite" />
      </Float3D>
      <Float3D x={322} y={236} z={100} scale={0.8 + 0.2 * chip(24.2, 26.0)} opacity={chip(24.2, 26.0)}>
        <GlassChip icon="check" title="Free cancellation" sub="until 7 days before" />
      </Float3D>
    </>
  );

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <BigWord text="Stay" x={100 - (t - 20) * 20} y={220} size={640} color={COLORS.navy} opacity={0.05 * word1} />
      <BigWord text="Reserve" x={60 - (t - 26) * 20} y={220} size={600} color={COLORS.navy} opacity={0.05 * word2} />

      <Caption t={t} start={20.5} end={25.2} eyebrow="02 — STAY" lines={['Suites chosen', <em key="a" style={{color: COLORS.goldDeep}}>with intent.</em>]} />
      <Caption t={t} start={26.3} end={28.6} eyebrow="03 — RESERVE" lines={['Dates, guests,', <em key="b" style={{color: COLORS.goldDeep}}>and done.</em>]} />

      <ScenePhone world={world} />
    </div>
  );
};
