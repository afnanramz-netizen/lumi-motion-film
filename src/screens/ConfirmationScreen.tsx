import React from 'react';
import {Icon, IconName} from '../components/Icon';
import {BRAND, COLORS, FONT, GOLD_GRADIENT} from '../data/brand';
import {ease, prog, spr} from '../lib/motion';
import {useFilmFps} from '../lib/time';
import {CARD_SHADOW, entrance, GoldButton, H, HomeIndicator, INK, INK_60, Photo, StatusBar, W} from './ui';

const ITINERARY: Array<{icon: IconName; title: string; when: string}> = [
  {icon: 'plane', title: 'London Heathrow → Malé', when: 'Sun 14 Mar · 21:35'},
  {icon: 'seaplane', title: 'Seaplane to Baa Atoll', when: 'Mon 15 Mar · 10:15'},
  {icon: 'bed', title: 'Check-in · The Azure Retreat', when: 'Mon 15 Mar · 15:00'},
];

/** SCREEN 6 — CONFIRMATION. `t` = seconds since the screen appeared. */
export const ConfirmationScreen: React.FC<{t: number; press?: number}> = ({t, press = 0}) => {
  const fps = useFilmFps();
  const ringDraw = prog(t, 0.15, 0.95, ease.inOut);
  const fill = prog(t, 0.7, 1.15, ease.out);
  const checkDraw = prog(t, 0.85, 1.35, ease.out);
  const pulse = (delay: number) => prog(t, 1.0 + delay, 2.2 + delay, ease.out);
  const e = (start: number) => spr(t, start, fps);
  const R = 42;
  const C = 2 * Math.PI * R;

  return (
    <div style={{position: 'absolute', inset: 0, width: W, height: H, background: COLORS.ivory, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 360, background: 'radial-gradient(260px 220px at 50% 130px, rgba(198,168,117,0.22), rgba(198,168,117,0))'}} />

      {/* animated confirmation mark */}
      <div style={{position: 'absolute', left: W / 2 - 60, top: 74, width: 120, height: 120}}>
        {[0, 0.28].map((d, i) => {
          const p = pulse(d);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                border: `1.5px solid ${COLORS.gold}`,
                opacity: p > 0 && p < 1 ? (1 - p) * 0.6 : 0,
                transform: `scale(${0.74 + p * 0.75})`,
              }}
            />
          );
        })}
        <svg width={120} height={120} viewBox="0 0 120 120" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <circle cx="60" cy="60" r={R + 6} fill={COLORS.goldLight} opacity={0.35 * fill} />
          <circle cx="60" cy="60" r={R} fill={`rgba(198,168,117,${fill})`} stroke={COLORS.goldDeep} strokeWidth="2" strokeDasharray={C} strokeDashoffset={C * (1 - ringDraw)} transform="rotate(-90 60 60)" strokeLinecap="round" />
          <path d="M42 61l12.5 12.5L79 47" fill="none" stroke={COLORS.navy} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset={60 * (1 - checkDraw)} />
        </svg>
      </div>

      <div style={{position: 'absolute', left: 0, width: W, top: 208, textAlign: 'center', ...entrance(e(1.05), 24)}}>
        <div style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 44, lineHeight: '44px', color: INK, letterSpacing: '-0.012em'}}>
          Your escape
          <br />
          <span style={{fontStyle: 'italic', color: COLORS.goldDeep}}>awaits.</span>
        </div>
      </div>

      <div style={{position: 'absolute', left: 0, width: W, top: 312, textAlign: 'center', fontFamily: FONT.sans, fontWeight: 500, fontSize: 13.5, color: INK_60, ...entrance(e(1.35), 16)}}>
        Your reservation is confirmed.
      </div>

      {/* booking reference */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          top: 346,
          width: 250,
          height: 62,
          borderRadius: 20,
          border: `1.5px dashed ${COLORS.gold}`,
          background: 'rgba(255,255,255,0.7)',
          textAlign: 'center',
          ...entrance(e(1.55), 20),
        }}
      >
        <div style={{marginTop: 9, fontFamily: FONT.sans, fontWeight: 800, fontSize: 9.5, letterSpacing: '0.26em', color: COLORS.goldDeep}}>BOOKING REFERENCE</div>
        <div style={{marginTop: 3, fontFamily: FONT.serif, fontWeight: 600, fontSize: 28, lineHeight: '28px', letterSpacing: '0.1em', color: INK}}>{BRAND.bookingRef}</div>
      </div>

      {/* destination */}
      <div style={{position: 'absolute', left: 24, top: 428, width: 342, height: 76, borderRadius: 26, background: COLORS.white, boxShadow: CARD_SHADOW, ...entrance(e(2.0), 22)}}>
        <div style={{position: 'absolute', left: 9, top: 9, width: 58, height: 58, borderRadius: 18, overflow: 'hidden'}}>
          <Photo file="maldives.jpg" pos="28% 55%" />
        </div>
        <div style={{position: 'absolute', left: 80, top: 12}}>
          <div style={{fontFamily: FONT.serif, fontWeight: 600, fontSize: 21, lineHeight: '22px', color: INK}}>Maldives</div>
          <div style={{marginTop: 4, fontFamily: FONT.sans, fontWeight: 600, fontSize: 11.5, color: INK_60}}>The Azure Retreat · Overwater Villa</div>
          <div style={{marginTop: 3, fontFamily: FONT.sans, fontWeight: 800, fontSize: 11.5, color: COLORS.goldDeep}}>15 – 22 Mar 2027 · 3 guests</div>
        </div>
      </div>

      {/* itinerary */}
      <div
        style={{
          position: 'absolute',
          left: 24,
          top: 520,
          width: 342,
          height: 200,
          borderRadius: 28,
          background: COLORS.navy,
          boxShadow: '0 22px 44px rgba(16,29,43,0.3)',
          overflow: 'hidden',
          ...entrance(e(2.5), 28),
        }}
      >
        <div style={{position: 'absolute', left: 22, top: 18, fontFamily: FONT.sans, fontWeight: 800, fontSize: 10.5, letterSpacing: '0.24em', color: COLORS.gold}}>TRAVEL ITINERARY</div>
        <div style={{position: 'absolute', left: 38, top: 62, width: 1.5, height: 100 * prog(t, 3.0, 4.3, ease.inOut), background: 'rgba(198,168,117,0.5)'}} />
        {ITINERARY.map((it, i) => {
          const p = e(3.0 + i * 0.5);
          return (
            <div key={it.title} style={{position: 'absolute', left: 22, top: 50 + i * 50, width: 300, display: 'flex', alignItems: 'center', gap: 14, opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * 26}px)`}}>
              <div style={{width: 34, height: 34, borderRadius: '50%', background: GOLD_GRADIENT, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
                <Icon name={it.icon} size={17} color={INK} stroke={1.8} />
              </div>
              <div>
                <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 13.5, color: COLORS.ivory}}>{it.title}</div>
                <div style={{marginTop: 3, fontFamily: FONT.sans, fontWeight: 500, fontSize: 11.5, color: 'rgba(246,242,234,0.62)'}}>{it.when}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{position: 'absolute', left: 24, top: 744, ...entrance(e(4.5), 22)}}>
        <GoldButton label="View booking" width={342} press={press} icon="arrowRight" />
      </div>
      <HomeIndicator />
      <StatusBar />
    </div>
  );
};
