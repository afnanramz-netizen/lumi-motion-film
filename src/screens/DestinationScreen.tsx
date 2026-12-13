import React from 'react';
import {Icon, IconName} from '../components/Icon';
import {COLORS, FONT, GOLD_GRADIENT} from '../data/brand';
import {DESTINATIONS, euro} from '../data/destinations';
import {AZURE} from '../data/hotels';
import {ease, prog, spr} from '../lib/motion';
import {useFilmFps} from '../lib/time';
import {CARD_SHADOW, entrance, GlassButton, GoldButton, H, HomeIndicator, INK, INK_60, Photo, scrim, SectionTitle, Stars, StatusBar, W} from './ui';

export const DEST_LAYOUT = {
  hero: {x: 0, y: 0, w: 390, h: 470},
  hotelCard: {x: 24, y: 952, w: 342, h: 180},
};

const HIGHLIGHTS: Array<{icon: IconName; label: string}> = [
  {icon: 'bed', label: 'Overwater villas'},
  {icon: 'utensils', label: 'Sandbank dining'},
  {icon: 'waves', label: 'Reef snorkelling'},
];

const WEATHER: Array<{icon: IconName; value: string; label: string}> = [
  {icon: 'sun', value: '29°C', label: 'Avg. in March'},
  {icon: 'calendar', value: 'Nov–Apr', label: 'Best season'},
  {icon: 'plane', value: '9h 40m', label: 'From London'},
];

type Props = {
  t: number;
  scroll?: number;
  /** while true the hero photo is drawn by the shared-element overlay instead */
  hideHero?: boolean;
  press?: number;
  /** 0–1: the featured-hotel photo is lifting into the hotel screen (hide the card) */
  lift?: number;
};

/** SCREEN 3 — DESTINATION DETAILS (Maldives). */
export const DestinationScreen: React.FC<Props> = ({t, scroll = 0, hideHero = false, press = 0, lift = 0}) => {
  const fps = useFilmFps();
  const d = DESTINATIONS.maldives;
  const e = (i: number) => spr(t, 0.35 + i * 0.09, fps);
  const hc = DEST_LAYOUT.hotelCard;
  const heroShift = scroll * 0.55;

  return (
    <div style={{position: 'absolute', inset: 0, width: W, height: H, background: COLORS.ivory, overflow: 'hidden'}}>
      {/* hero photograph with parallax */}
      <div style={{position: 'absolute', left: 0, top: -heroShift, width: W, height: 470, overflow: 'hidden', opacity: hideHero ? 0 : 1}}>
        <Photo file={d.image} pos={d.imagePos} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,18,28,0.45) 0%, rgba(10,18,28,0) 28%)'}} />
      </div>

      <div style={{position: 'absolute', left: 0, top: 0, width: W, transform: `translateY(${-scroll}px)`}}>
        {/* floating controls */}
        <GlassButton icon="arrowLeft" style={{position: 'absolute', left: 22, top: 58, opacity: prog(t, 0.2, 0.7)}} />
        <GlassButton icon="heart" style={{position: 'absolute', right: 74, top: 58, opacity: prog(t, 0.25, 0.75)}} />
        <GlassButton icon="share" style={{position: 'absolute', right: 22, top: 58, opacity: prog(t, 0.3, 0.8)}} />

        {/* sheet */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 372 + (1 - prog(t, 0.2, 1.1, ease.out)) * 60,
            width: W,
            height: 1100,
            borderRadius: '34px 34px 0 0',
            background: COLORS.ivory,
            boxShadow: '0 -18px 40px rgba(10,18,28,0.18)',
          }}
        />

        <div style={{position: 'absolute', left: 24, top: 408, width: 342, ...entrance(e(0), 20)}}>
          <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 11, letterSpacing: '0.24em', color: COLORS.goldDeep}}>{d.region} · 26 ATOLLS</div>
        </div>
        <div style={{position: 'absolute', left: 24, top: 426, width: 342, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', ...entrance(e(1), 26)}}>
          <div style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 56, lineHeight: '58px', color: INK, letterSpacing: '-0.015em'}}>{d.name}</div>
          <div style={{marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderRadius: 16, background: COLORS.white, boxShadow: CARD_SHADOW, fontFamily: FONT.sans, fontWeight: 800, fontSize: 12.5, color: INK}}>
            <Icon name="star" size={14} color={COLORS.gold} fill={COLORS.gold} stroke={1} />
            {d.rating}
            <span style={{fontWeight: 500, color: INK_60}}>({d.reviews})</span>
          </div>
        </div>
        <div style={{position: 'absolute', left: 24, top: 498, width: 342, fontFamily: FONT.sans, fontWeight: 400, fontSize: 14.5, lineHeight: '23px', color: INK_60, ...entrance(e(2), 22)}}>
          {d.blurb}
        </div>

        <SectionTitle title="Travel highlights" style={{position: 'absolute', left: 24, top: 612, width: 342, ...entrance(e(3), 18)}} />
        {HIGHLIGHTS.map((h, i) => (
          <div
            key={h.label}
            style={{
              position: 'absolute',
              left: 24 + i * 118,
              top: 652,
              width: 106,
              height: 92,
              borderRadius: 24,
              background: COLORS.white,
              boxShadow: CARD_SHADOW,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 9,
              ...entrance(spr(t, 0.35 + 3.5 * 0.09 + i * 0.07, fps), 24),
            }}
          >
            <div style={{width: 38, height: 38, borderRadius: '50%', background: 'rgba(198,168,117,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name={h.icon} size={20} color={COLORS.goldDeep} />
            </div>
            <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 11.2, color: INK}}>{h.label}</div>
          </div>
        ))}

        <SectionTitle title="Weather & travel" style={{position: 'absolute', left: 24, top: 770, width: 342, ...entrance(e(5), 18)}} />
        {WEATHER.map((w, i) => (
          <div
            key={w.label}
            style={{
              position: 'absolute',
              left: 24 + i * 118,
              top: 810,
              width: 106,
              height: 88,
              borderRadius: 24,
              background: COLORS.navy,
              padding: '14px 14px',
              ...entrance(spr(t, 0.35 + 5.5 * 0.09 + i * 0.07, fps), 24),
            }}
          >
            <Icon name={w.icon} size={18} color={COLORS.gold} />
            <div style={{marginTop: 9, fontFamily: FONT.serif, fontWeight: 600, fontSize: 22, lineHeight: '24px', whiteSpace: 'nowrap', color: COLORS.ivory}}>{w.value}</div>
            <div style={{marginTop: 4, fontFamily: FONT.sans, fontWeight: 500, fontSize: 10, whiteSpace: 'nowrap', color: 'rgba(246,242,234,0.62)'}}>{w.label}</div>
          </div>
        ))}

        <SectionTitle title="Featured hotels" action="See all" style={{position: 'absolute', left: 24, top: 918, width: 342, ...entrance(e(7), 18)}} />
        <div
          style={{
            position: 'absolute',
            left: hc.x,
            top: hc.y,
            width: hc.w,
            height: hc.h,
            borderRadius: 28,
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(16,29,43,0.22)',
            ...entrance(e(8), 26),
            transform: `translateY(${(1 - e(8)) * 26}px) scale(${1 - 0.02 * press})`,
            opacity: Math.min(1, e(8) * 1.6) * (1 - lift),
          }}
        >
          <Photo file={AZURE.images[0].file} pos={AZURE.images[0].pos} />
          <div style={{position: 'absolute', inset: 0, background: scrim(0.3, 0.85)}} />
          <div style={{position: 'absolute', left: 18, bottom: 16, right: 18, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between'}}>
            <div>
              <Stars n={5} size={12} />
              <div style={{marginTop: 7, fontFamily: FONT.serif, fontWeight: 500, fontSize: 28, lineHeight: '28px', color: '#fff'}}>{AZURE.name}</div>
              <div style={{marginTop: 5, fontFamily: FONT.sans, fontWeight: 500, fontSize: 12, color: 'rgba(255,255,255,0.82)'}}>{AZURE.location}</div>
            </div>
            <div style={{fontFamily: FONT.serif, fontWeight: 600, fontSize: 26, color: COLORS.goldLight}}>
              {euro(AZURE.pricePerNight)}
              <span style={{fontFamily: FONT.sans, fontWeight: 500, fontSize: 11, color: 'rgba(255,255,255,0.7)'}}>/n</span>
            </div>
          </div>
        </div>
      </div>

      {/* fixed call to action */}
      <div style={{position: 'absolute', left: 0, bottom: 0, width: W, height: 150, background: 'linear-gradient(180deg, rgba(246,242,234,0), rgba(246,242,234,1) 46%)', zIndex: 20}} />
      <div style={{position: 'absolute', left: 24, top: 758, zIndex: 25, opacity: prog(t, 0.7, 1.3) * (1 - lift)}}>
        <GoldButton label="Explore destination" width={342} icon="arrowRight" />
      </div>
      <HomeIndicator />
      <StatusBar color={scroll < 250 ? '#fff' : INK} bg={Math.min(1, Math.max(0, (scroll - 200) / 70))} />
    </div>
  );
};
