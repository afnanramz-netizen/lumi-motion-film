import React from 'react';
import {Img, staticFile} from 'remotion';
import {LumiMark} from '../components/LumiLogo';
import {LightSweep} from '../components/Transition';
import {LetterReveal} from '../components/Typography';
import {BRAND, COLORS, FONT} from '../data/brand';
import {SCENES} from '../data/timeline';
import {ease, mix, prog, smooth} from '../lib/motion';
import {useT} from '../lib/time';

const WORDS = BRAND.tagline.split(' ');

const Corner: React.FC<{x: number; y: number; flipX?: boolean; flipY?: boolean; p: number}> = ({x, y, flipX, flipY, p}) => {
  const L = 74 * p;
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <svg width={160} height={160} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <path d={`M0 ${L * sy} L0 0 L${L * sx} 0`} transform={`translate(${flipX ? 0 : 0},${flipY ? 0 : 0})`} fill="none" stroke={COLORS.goldLight} strokeWidth={1.6} strokeOpacity={0.85} />
    </svg>
  );
};

/** SCENE 01 — Cinematic brand intro (0–5 s). */
export const IntroScene: React.FC = () => {
  const t = useT();
  if (t >= SCENES.intro.to + 0.2) return null;

  // slow aerial-style push-in, with a rack-focus from soft to sharp
  const zoom = smooth(t, [[0, 1.24], [2.7, 1.12], [5.4, 1.045]]);
  const panX = smooth(t, [[0, 56], [5.4, -34]]);
  const panY = smooth(t, [[0, 28], [5.4, -12]]);
  const blur = mix(prog(t, 0, 1.8, ease.out), 16, 0);
  const brightness = mix(prog(t, 0, 1.6, ease.out), 0.35, 1);

  const cornerP = prog(t, 0.6, 1.9, ease.out);
  const markP = prog(t, 1.0, 2.4, ease.inOut);
  const ruleP = prog(t, 2.7, 3.6, ease.inOut);
  const outP = prog(t, 3.95, 4.7, ease.in);
  const meta = prog(t, 0.9, 1.8, ease.out) * (1 - prog(t, 3.9, 4.4));

  return (
    <div style={{position: 'absolute', inset: 0, background: '#05080c', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: -40, filter: `blur(${blur}px) brightness(${brightness})`}}>
        <Img
          src={staticFile('images/maldives-sunset.jpg')}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 58%',
            transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          }}
        />
      </div>
      {/* atmosphere */}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(10,18,28,0.78) 0%, rgba(10,18,28,0.12) 52%, rgba(10,18,28,0.34) 100%)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(1500px 900px at 50% 46%, rgba(10,18,28,0) 38%, rgba(5,8,12,0.62) 100%)'}} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          mixBlendMode: 'screen',
          background: `radial-gradient(900px 560px at ${mix(prog(t, 0, 5), 25, 70)}% 24%, rgba(236,190,120,0.26), rgba(236,190,120,0) 70%)`,
        }}
      />
      <LightSweep p={prog(t, 1.9, 3.7, ease.inOut)} opacity={0.34} />

      {/* fine gold frame */}
      <Corner x={64} y={64} p={cornerP} />
      <Corner x={1856} y={64} flipX p={cornerP} />
      <Corner x={64} y={1016} flipY p={cornerP} />
      <Corner x={1856} y={1016} flipX flipY p={cornerP} />

      {/* editorial metadata */}
      <div style={{position: 'absolute', left: 116, bottom: 106, opacity: meta, fontFamily: FONT.sans, fontWeight: 600, fontSize: 15, letterSpacing: '0.34em', color: 'rgba(246,242,234,0.78)'}}>
        MALDIVES — 3.2028° N, 73.2207° E
      </div>
      <div style={{position: 'absolute', right: 116, bottom: 106, opacity: meta, fontFamily: FONT.sans, fontWeight: 600, fontSize: 15, letterSpacing: '0.34em', color: 'rgba(246,242,234,0.78)'}}>
        A CONCEPT FILM
      </div>

      {/* brand lockup */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateY(${-outP * 70}px)`,
          opacity: 1 - outP,
          filter: outP > 0 ? `blur(${outP * 10}px)` : undefined,
        }}
      >
        <div style={{opacity: markP, transform: `translateY(${(1 - markP) * 14}px)`}}>
          <LumiMark size={92} color={COLORS.goldLight} draw={markP} strokeWidth={1.4} />
        </div>
        <LetterReveal
          text="LUMI"
          t={t}
          start={1.35}
          style={{marginTop: 22, fontFamily: FONT.serif, fontWeight: 300, fontSize: 270, lineHeight: '230px', color: COLORS.ivory, textShadow: '0 10px 60px rgba(10,18,28,0.45)'}}
        />
        <div style={{marginTop: 34, width: 560 * ruleP, height: 1.5, background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`}} />
        <div style={{marginTop: 36, display: 'flex', gap: 22, fontFamily: FONT.sans, fontWeight: 600, fontSize: 25, letterSpacing: '0.5em', color: COLORS.goldLight}}>
          {WORDS.map((w, i) => {
            const p = prog(t, 3.0 + i * 0.16, 3.0 + i * 0.16 + 0.8, ease.out);
            return (
              <span key={i} style={{display: 'inline-block', overflow: 'hidden', paddingBottom: 6, marginBottom: -6}}>
                <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 110}%)`, opacity: Math.min(1, p * 2)}}>{w}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* open from black */}
      <div style={{position: 'absolute', inset: 0, background: '#000', opacity: 1 - prog(t, 0, 1.3, ease.out), pointerEvents: 'none'}} />
    </div>
  );
};
