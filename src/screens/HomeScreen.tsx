import React from 'react';
import {Icon, IconName} from '../components/Icon';
import {LumiMark, LumiWordmark} from '../components/LumiLogo';
import {COLORS, FONT, GOLD_GRADIENT} from '../data/brand';
import {DESTINATIONS, euro} from '../data/destinations';
import {CURATED} from '../data/hotels';
import {ease, prog, spr} from '../lib/motion';
import {useFilmFps} from '../lib/time';
import {
  BottomNav,
  CARD_SHADOW,
  Chip,
  entrance,
  H,
  INK,
  INK_40,
  INK_60,
  Photo,
  scrim,
  SectionTitle,
  StatusBar,
  W,
} from './ui';

/** Content layout (scroll space). Exposed so the demo script can aim taps precisely. */
export const HOME_LAYOUT = {
  featured: {x: 24, y: 304, w: 342, h: 210},
  popularY: 578,
  categoriesY: 778,
  curatedY: 932,
};

const POPULAR = [DESTINATIONS.santorini, DESTINATIONS.kyoto, DESTINATIONS.kohmak, DESTINATIONS.maldives];
const CATEGORIES: Array<{icon: IconName; label: string}> = [
  {icon: 'waves', label: 'Beaches'},
  {icon: 'mountain', label: 'Mountains'},
  {icon: 'building', label: 'Cities'},
  {icon: 'sparkle', label: 'Experiences'},
];

/** SCREEN 1 — HOME. `t` = seconds since the screen woke; `scroll` in px. */
export const HomeScreen: React.FC<{t: number; scroll?: number}> = ({t, scroll = 0}) => {
  const fps = useFilmFps();
  const e = (i: number) => spr(t, 0.28 + i * 0.1, fps);
  const featured = HOME_LAYOUT.featured;
  const mask = prog(t, 0.5, 1.5, ease.out);
  const drift = 1.1 - Math.min(t, 8) * 0.006; // slow cinematic push on the featured photo

  return (
    <div style={{position: 'absolute', inset: 0, background: COLORS.ivory, overflow: 'hidden', width: W, height: H}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, transform: `translateY(${-scroll}px)`}}>
        {/* header */}
        <div style={{position: 'absolute', left: 24, top: 62, width: 342, height: 42, display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...entrance(e(0), 18)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
            <LumiMark size={30} color={COLORS.goldDeep} strokeWidth={2} />
            <LumiWordmark size={21} spacing={0.36} />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{width: 42, height: 42, borderRadius: '50%', background: COLORS.white, boxShadow: CARD_SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
              <Icon name="bell" size={20} color={INK} />
              <div style={{position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: '50%', background: COLORS.gold, border: '2px solid #fff'}} />
            </div>
            <div style={{width: 42, height: 42, borderRadius: '50%', border: `1.5px solid ${COLORS.gold}`, padding: 3}}>
              <div style={{width: '100%', height: '100%', borderRadius: '50%', background: COLORS.navy, color: COLORS.goldLight, fontFamily: FONT.serif, fontWeight: 500, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                A
              </div>
            </div>
          </div>
        </div>

        {/* greeting */}
        <div style={{position: 'absolute', left: 24, top: 124, width: 342, ...entrance(e(1), 22)}}>
          <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 11, letterSpacing: '0.22em', color: COLORS.goldDeep}}>GOOD EVENING, AMELIA</div>
          <div style={{marginTop: 9, fontFamily: FONT.serif, fontWeight: 500, fontSize: 35, lineHeight: '38px', color: INK, letterSpacing: '-0.01em'}}>
            Where would you
            <br />
            like to <span style={{fontStyle: 'italic', fontWeight: 400, color: COLORS.goldDeep}}>escape?</span>
          </div>
        </div>

        {/* search */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 236,
            width: 342,
            height: 54,
            borderRadius: 27,
            background: COLORS.white,
            boxShadow: CARD_SHADOW,
            display: 'flex',
            alignItems: 'center',
            padding: '0 8px 0 20px',
            gap: 12,
            ...entrance(e(2), 20),
          }}
        >
          <Icon name="search" size={20} color={INK_60} />
          <div style={{flex: 1, fontFamily: FONT.sans, fontWeight: 500, fontSize: 14.5, color: INK_40}}>Search destinations</div>
          <div style={{width: 38, height: 38, borderRadius: '50%', background: GOLD_GRADIENT, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="sliders" size={18} color={INK} stroke={1.9} />
          </div>
        </div>

        {/* featured */}
        <div
          style={{
            position: 'absolute',
            left: featured.x,
            top: featured.y + 6,
            width: featured.w,
            height: featured.h,
            borderRadius: 30,
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(16,29,43,0.2)',
            clipPath: `inset(0 0 ${(1 - mask) * 100}% 0 round 30px)`,
            opacity: Math.min(1, e(3) * 2),
          }}
        >
          <Photo file="maldives.jpg" pos="28% 55%" scale={drift} />
          <div style={{position: 'absolute', inset: 0, background: scrim(0.38, 0.8)}} />
          <Chip label="FEATURED" icon="sparkle" style={{position: 'absolute', left: 16, top: 16, background: 'rgba(16,29,43,0.5)', color: COLORS.goldLight}} />
          <div style={{position: 'absolute', left: 20, bottom: 18, right: 20, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between'}}>
            <div>
              <div style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 38, lineHeight: '38px', color: '#fff'}}>Maldives</div>
              <div style={{marginTop: 6, fontFamily: FONT.sans, fontWeight: 500, fontSize: 12.5, color: 'rgba(255,255,255,0.82)'}}>
                Baa Atoll · from {euro(DESTINATIONS.maldives.priceFrom)} / night
              </div>
            </div>
            <div style={{width: 44, height: 44, borderRadius: '50%', background: GOLD_GRADIENT, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name="arrowRight" size={20} color={INK} stroke={2} />
            </div>
          </div>
        </div>

        {/* popular */}
        <SectionTitle title="Popular destinations" action="See all" style={{position: 'absolute', left: 24, top: 538, width: 342, ...entrance(e(4), 16)}} />
        {POPULAR.map((d, i) => (
          <div
            key={d.id}
            style={{
              position: 'absolute',
              left: 24 + i * 132,
              top: HOME_LAYOUT.popularY,
              width: 120,
              height: 136,
              borderRadius: 24,
              overflow: 'hidden',
              boxShadow: '0 12px 26px rgba(16,29,43,0.16)',
              ...entrance(spr(t, 0.28 + 5 * 0.1 + i * 0.08, fps), 28),
            }}
          >
            <Photo file={d.image} pos={d.imagePos} />
            <div style={{position: 'absolute', inset: 0, background: scrim(0.45, 0.78)}} />
            <div style={{position: 'absolute', left: 12, bottom: 11}}>
              <div style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 21, lineHeight: '20px', color: '#fff'}}>{d.name}</div>
              <div style={{marginTop: 3, fontFamily: FONT.sans, fontSize: 10.5, fontWeight: 600, color: 'rgba(255,255,255,0.8)'}}>{d.country}</div>
            </div>
          </div>
        ))}

        {/* categories */}
        <SectionTitle title="Travel categories" style={{position: 'absolute', left: 24, top: 740, width: 342, ...entrance(e(6), 16)}} />
        {CATEGORIES.map((c, i) => (
          <div
            key={c.label}
            style={{
              position: 'absolute',
              left: 24 + i * 88,
              top: HOME_LAYOUT.categoriesY,
              width: 78,
              height: 88,
              borderRadius: 24,
              background: COLORS.white,
              boxShadow: CARD_SHADOW,
              border: i === 0 ? `1.5px solid ${COLORS.gold}` : '1.5px solid transparent',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 9,
              ...entrance(spr(t, 0.28 + 6.4 * 0.1 + i * 0.07, fps), 22),
            }}
          >
            <div style={{width: 40, height: 40, borderRadius: '50%', background: 'rgba(198,168,117,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name={c.icon} size={21} color={COLORS.goldDeep} stroke={1.7} />
            </div>
            <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 10.6, color: INK}}>{c.label}</div>
          </div>
        ))}

        {/* curated hotels */}
        <SectionTitle title="Curated for you" action="View all" style={{position: 'absolute', left: 24, top: 894, width: 342, ...entrance(e(7), 16)}} />
        {CURATED.map((h, i) => (
          <div
            key={h.name}
            style={{
              position: 'absolute',
              left: 24,
              top: HOME_LAYOUT.curatedY + i * 126,
              width: 342,
              height: 112,
              borderRadius: 28,
              background: COLORS.white,
              boxShadow: CARD_SHADOW,
              ...entrance(spr(t, 0.28 + 7.5 * 0.1 + i * 0.1, fps), 26),
            }}
          >
            <div style={{position: 'absolute', left: 8, top: 8, width: 96, height: 96, borderRadius: 21, overflow: 'hidden'}}>
              <Photo file={h.image} pos={h.pos} />
            </div>
            <div style={{position: 'absolute', left: 120, top: 15, right: 16}}>
              <div style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 21, lineHeight: '22px', color: INK}}>{h.name}</div>
              <div style={{marginTop: 6, display: 'flex', alignItems: 'center', gap: 5, fontFamily: FONT.sans, fontSize: 11.5, fontWeight: 500, color: INK_60}}>
                <Icon name="pin" size={13} color={COLORS.goldDeep} stroke={1.8} />
                {h.location}
              </div>
              <div style={{marginTop: 12, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 5, fontFamily: FONT.sans, fontWeight: 700, fontSize: 12, color: INK}}>
                  <Icon name="star" size={13} color={COLORS.gold} fill={COLORS.gold} stroke={1} />
                  {h.rating}
                </div>
                <div>
                  <span style={{fontFamily: FONT.serif, fontWeight: 600, fontSize: 21, color: INK}}>{euro(h.price)}</span>
                  <span style={{fontFamily: FONT.sans, fontSize: 10.5, color: INK_60}}> /night</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div style={{position: 'absolute', top: 1180, height: 120, width: 1}} />
      </div>

      <StatusBar bg={prog(scroll, 24, 90, ease.inOut)} />
      <BottomNav active={0} />
    </div>
  );
};
