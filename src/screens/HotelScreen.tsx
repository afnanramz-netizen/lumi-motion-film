import React from 'react';
import {Icon} from '../components/Icon';
import {COLORS, FONT, GOLD_GRADIENT} from '../data/brand';
import {euro} from '../data/destinations';
import {AZURE} from '../data/hotels';
import {ease, mix, prog, spr} from '../lib/motion';
import {useFilmFps} from '../lib/time';
import {CARD_SHADOW, entrance, GlassButton, GoldButton, H, HomeIndicator, INK, INK_60, Photo, scrim, SectionTitle, Stars, StatusBar, W} from './ui';

export const HOTEL_LAYOUT = {hero: {x: 0, y: 0, w: 390, h: 400}};

type Props = {
  t: number;
  scroll?: number;
  /** carousel position, fractional: 0 → 2 */
  carousel?: number;
  press?: number;
  /** hero is drawn by the shared-element overlay while true */
  hideHero?: boolean;
};

/** SCREEN 4 — HOTEL DETAILS (The Azure Retreat). */
export const HotelScreen: React.FC<Props> = ({t, scroll = 0, carousel = 0, press = 0, hideHero = false}) => {
  const fps = useFilmFps();
  const e = (i: number) => spr(t, 0.4 + i * 0.09, fps);
  const rvRoom = (i: number) => prog(scroll, 130 + i * 34, 270 + i * 34, ease.out);
  const rvAmen = (i: number) => prog(scroll, 170 + i * 16, 300 + i * 16, ease.out);
  const heroShift = scroll * 0.5;

  return (
    <div style={{position: 'absolute', inset: 0, width: W, height: H, background: COLORS.ivory, overflow: 'hidden'}}>
      {/* hero carousel */}
      <div style={{position: 'absolute', left: 0, top: -heroShift, width: W, height: 400, overflow: 'hidden', opacity: hideHero ? 0 : 1}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W * 3, height: 400, transform: `translateX(${-carousel * W}px)`}}>
          {AZURE.images.map((im, i) => (
            <div key={im.file} style={{position: 'absolute', left: i * W, top: 0, width: W, height: 400, overflow: 'hidden'}}>
              <Photo file={im.file} pos={im.pos} style={{transform: `translateX(${(carousel - i) * 46}px) scale(1.12)`}} />
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,18,28,0.45) 0%, rgba(10,18,28,0) 26%)'}} />
        {/* pager */}
        <div style={{position: 'absolute', left: 0, width: W, top: 336, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6}}>
          {AZURE.images.map((_, i) => {
            const on = Math.max(0, 1 - Math.abs(carousel - i));
            return <div key={i} style={{width: mix(on, 6, 24), height: 6, borderRadius: 3, background: on > 0.5 ? COLORS.gold : 'rgba(255,255,255,0.65)'}} />;
          })}
        </div>
      </div>

      <div style={{position: 'absolute', left: 0, top: 0, width: W, transform: `translateY(${-scroll}px)`}}>
        <GlassButton icon="arrowLeft" style={{position: 'absolute', left: 22, top: 58, opacity: prog(t, 0.3, 0.8)}} />
        <GlassButton icon="heart" style={{position: 'absolute', right: 22, top: 58, opacity: prog(t, 0.35, 0.85)}} />

        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 372 + (1 - prog(t, 0.25, 1.15, ease.out)) * 50,
            width: W,
            height: 1100,
            borderRadius: '34px 34px 0 0',
            background: COLORS.ivory,
            boxShadow: '0 -18px 40px rgba(10,18,28,0.16)',
          }}
        />

        <div style={{position: 'absolute', left: 24, top: 404, fontFamily: FONT.sans, fontWeight: 700, fontSize: 11, letterSpacing: '0.24em', color: COLORS.goldDeep, ...entrance(e(0), 18)}}>BAA ATOLL · MALDIVES</div>
        <div style={{position: 'absolute', left: 24, top: 424, width: 342, fontFamily: FONT.serif, fontWeight: 500, fontSize: 44, lineHeight: '46px', color: INK, letterSpacing: '-0.012em', ...entrance(e(1), 26)}}>
          {AZURE.name}
        </div>
        <div style={{position: 'absolute', left: 24, top: 484, width: 342, display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...entrance(e(2), 20)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <Stars n={AZURE.stars} size={15} />
            <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 13, color: INK}}>{AZURE.rating.toFixed(1)}</span>
            <span style={{fontFamily: FONT.sans, fontWeight: 500, fontSize: 12, color: INK_60}}>({AZURE.reviews})</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 6, padding: '6px 11px', borderRadius: 14, background: 'rgba(198,168,117,0.18)', fontFamily: FONT.sans, fontWeight: 700, fontSize: 11, color: COLORS.goldDeep}}>
            <Icon name="check" size={13} color={COLORS.goldDeep} stroke={2.4} />
            Free cancellation
          </div>
        </div>

        {/* price card */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 524,
            width: 342,
            height: 72,
            borderRadius: 26,
            background: COLORS.navy,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            boxShadow: '0 18px 34px rgba(16,29,43,0.28)',
            ...entrance(e(3), 24),
          }}
        >
          <div style={{display: 'flex', alignItems: 'baseline', gap: 8}}>
            <span style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 40, color: COLORS.ivory}}>{euro(AZURE.pricePerNight)}</span>
            <span style={{fontFamily: FONT.sans, fontWeight: 500, fontSize: 13, color: COLORS.gold}}>per night</span>
          </div>
          <div style={{textAlign: 'right', fontFamily: FONT.sans, fontSize: 11, lineHeight: '15px', color: 'rgba(246,242,234,0.6)'}}>
            Breakfast & seaplane
            <br />
            transfer included
          </div>
        </div>

        <div style={{position: 'absolute', left: 24, top: 614, width: 342, fontFamily: FONT.sans, fontSize: 14, lineHeight: '22.5px', color: INK_60, ...entrance(e(4), 20)}}>
          {AZURE.blurb}
        </div>

        <SectionTitle title="Room categories" action="Compare" style={{position: 'absolute', left: 24, top: 696, width: 342, ...entrance(e(5), 18)}} />
        {AZURE.rooms.map((r, i) => {
          const rv = rvRoom(i);
          const selected = r.id === 'overwater';
          return (
            <div
              key={r.id}
              style={{
                position: 'absolute',
                left: 24 + i * 232,
                top: 736,
                width: 220,
                height: 154,
                borderRadius: 26,
                background: COLORS.white,
                boxShadow: CARD_SHADOW,
                border: selected ? `1.5px solid ${COLORS.gold}` : '1.5px solid transparent',
                overflow: 'hidden',
                opacity: Math.min(1, rv * 1.6),
                transform: `translate(${(1 - rv) * 46}px, ${(1 - rv) * 18}px)`,
              }}
            >
              <div style={{position: 'absolute', left: 0, top: 0, width: 220, height: 78, overflow: 'hidden'}}>
                <Photo file={r.image} pos={r.imagePos} />
              </div>
              <div style={{position: 'absolute', left: 14, top: 88}}>
                <div style={{fontFamily: FONT.serif, fontWeight: 600, fontSize: 19, lineHeight: '20px', color: INK}}>{r.name}</div>
                <div style={{marginTop: 4, fontFamily: FONT.sans, fontWeight: 500, fontSize: 11, color: INK_60}}>
                  {r.size} · {r.note}
                </div>
                <div style={{marginTop: 6, fontFamily: FONT.sans, fontWeight: 800, fontSize: 12.5, color: COLORS.goldDeep}}>
                  {euro(r.price)} <span style={{fontWeight: 500, color: INK_60}}>/ night</span>
                </div>
              </div>
              {selected && (
                <div style={{position: 'absolute', right: 10, top: 10, width: 24, height: 24, borderRadius: '50%', background: GOLD_GRADIENT, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Icon name="check" size={14} color={INK} stroke={2.6} />
                </div>
              )}
            </div>
          );
        })}

        <SectionTitle title="Amenities" style={{position: 'absolute', left: 24, top: 916, width: 342, ...entrance(e(7), 18)}} />
        {AZURE.amenities.map((a, i) => {
          const rv = rvAmen(i);
          return (
            <div
              key={a.label}
              style={{
                position: 'absolute',
                left: 24 + (i % 3) * 118,
                top: 958 + Math.floor(i / 3) * 96,
                width: 106,
                height: 84,
                borderRadius: 24,
                background: COLORS.white,
                boxShadow: CARD_SHADOW,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                opacity: Math.min(1, rv * 1.6),
                transform: `translateY(${(1 - rv) * 22}px)`,
              }}
            >
              <Icon name={a.icon} size={23} color={COLORS.goldDeep} stroke={1.6} />
              <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 10.8, color: INK}}>{a.label}</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', top: 1160, height: 120, width: 1}} />
      </div>

      {/* sticky reservation bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          width: W,
          height: 100,
          background: COLORS.ivory,
          borderTop: '1px solid rgba(16,29,43,0.08)',
          zIndex: 20,
        }}
      />
      <div style={{position: 'absolute', left: 24, top: 761, zIndex: 25}}>
        <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 10.5, letterSpacing: '0.14em', color: INK_60}}>FROM</div>
        <div style={{marginTop: 2}}>
          <span style={{fontFamily: FONT.serif, fontWeight: 600, fontSize: 30, color: INK}}>{euro(AZURE.pricePerNight)}</span>
          <span style={{fontFamily: FONT.sans, fontSize: 11, color: INK_60}}> /night</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 150, top: 764, zIndex: 25}}>
        <GoldButton label="Reserve your stay" width={216} press={press} />
      </div>
      <HomeIndicator />
      <StatusBar color={scroll < 250 ? '#fff' : INK} bg={Math.min(1, Math.max(0, (scroll - 200) / 70))} />
    </div>
  );
};
