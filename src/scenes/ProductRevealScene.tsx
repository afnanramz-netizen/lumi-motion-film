import React from 'react';
import {Float3D} from '../components/Smartphone';
import {GlassChip} from '../components/GlassChip';
import {Eyebrow, MaskLines} from '../components/Typography';
import {COLORS, FONT} from '../data/brand';
import {SCENES} from '../data/timeline';
import {ease, prog} from '../lib/motion';
import {useT} from '../lib/time';
import {BigWord, ScenePhone} from './ScenePhone';

/** SCENE 02 — 3D product reveal (5–12 s): the phone turns to face camera as LUMI wakes. */
export const ProductRevealScene: React.FC = () => {
  const t = useT();
  if (t < SCENES.reveal.from || t >= SCENES.reveal.to + 0.05) return null;

  const word = prog(t, 5.2, 6.8, ease.out) * (1 - prog(t, 10.8, 12.0, ease.inOut));
  const chip = (start: number, end: number) => prog(t, start, start + 0.9, ease.out) * (1 - prog(t, end, end + 0.7, ease.in));

  const world = (
    <>
      <Float3D x={-330} y={-210} z={110} scale={0.8 + 0.2 * chip(8.0, 11.0)} opacity={chip(8.0, 11.0)}>
        <GlassChip icon="pin" title="Maldives" sub="from €1,240 / night" />
      </Float3D>
      <Float3D x={318} y={-70} z={160} scale={0.8 + 0.2 * chip(8.5, 11.2)} opacity={chip(8.5, 11.2)}>
        <GlassChip icon="star" title="4.9 · Exceptional" sub="2,400 guest reviews" />
      </Float3D>
      <Float3D x={-300} y={240} z={70} scale={0.8 + 0.2 * chip(9.0, 11.4)} opacity={chip(9.0, 11.4)}>
        <GlassChip icon="check" title="Free cancellation" sub="on every stay" />
      </Float3D>
    </>
  );

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <BigWord text="LUMI" x={80 - (t - 5) * 16} y={190} size={640} color={COLORS.navy} opacity={0.05 * word} />

      <div style={{position: 'absolute', left: 150, top: 330, width: 900}}>
        <Eyebrow text="INTRODUCING LUMI" p={prog(t, 5.7, 6.5, ease.out) * (1 - prog(t, 9.7, 10.3))} />
        <MaskLines
          t={t}
          start={6.0}
          stagger={0.16}
          dur={1.1}
          outStart={9.7}
          outDur={0.7}
          style={{marginTop: 38, fontFamily: FONT.serif, fontWeight: 400, fontSize: 118, lineHeight: '112px', color: COLORS.navy, letterSpacing: '-0.015em'}}
          lines={[
            'Every journey,',
            <span key="b">
              <em style={{color: COLORS.goldDeep, fontWeight: 400}}>beautifully</em> curated.
            </span>,
          ]}
        />
        <MaskLines
          t={t}
          start={7.2}
          stagger={0.12}
          outStart={9.8}
          style={{marginTop: 44, width: 640, fontFamily: FONT.sans, fontWeight: 500, fontSize: 25, lineHeight: '38px', color: 'rgba(16,29,43,0.62)'}}
          lines={['One refined app for stays, destinations', 'and every moment in between.']}
        />
      </div>

      <ScenePhone world={world} />
    </div>
  );
};
