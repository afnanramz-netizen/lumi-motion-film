import React from 'react';
import {Icon} from '../components/Icon';
import {COLORS, FONT, GOLD_GRADIENT} from '../data/brand';
import {euro} from '../data/destinations';
import {AZURE, TAX_RATE} from '../data/hotels';
import {clamp, mix, spr} from '../lib/motion';
import {useFilmFps} from '../lib/time';
import {CARD_SHADOW, entrance, GoldButton, H, HomeIndicator, INK, INK_40, INK_60, Photo, Stars, StatusBar, W} from './ui';

type Props = {
  t: number;
  /** 0→1: check-out moves from 20 Mar to 22 Mar (5 → 7 nights) */
  dates?: number;
  /** 0→1: adults 2 → 3 */
  guests?: number;
  /** 0→1: Ocean Suite → Overwater Villa */
  room?: number;
  press?: number;
  /** 0→1 button shows spinner */
  loading?: number;
  spin?: number;
};

const CAL_X = 24 + 16;
const CAL_COL = 310 / 7;
const dayCenter = (d: number) => ({
  x: CAL_X + ((d - 15) % 7) * CAL_COL + CAL_COL / 2,
  y: 292 + Math.floor((d - 15) / 7) * 42 + 19,
});

const Label: React.FC<{text: string; top: number; style?: React.CSSProperties}> = ({text, top, style}) => (
  <div style={{position: 'absolute', left: 28, top, fontFamily: FONT.sans, fontWeight: 800, fontSize: 10.5, letterSpacing: '0.2em', color: COLORS.goldDeep, ...style}}>{text}</div>
);

/** SCREEN 5 — BOOKING. All prices are computed live from the selections. */
export const BookingScreen: React.FC<Props> = ({t, dates = 0, guests = 0, room = 0, press = 0, loading = 0, spin = 0}) => {
  const fps = useFilmFps();
  const e = (i: number) => spr(t, 0.3 + i * 0.08, fps);

  const endFloat = mix(dates, 20, 22);
  const endDay = Math.round(endFloat);
  const nightsF = endFloat - 15;
  const nights = Math.round(nightsF);
  const rate = mix(room, 1180, 1480);
  const roomName = room < 0.5 ? 'Ocean Suite' : 'Overwater Villa';
  const stay = rate * nightsF;
  const taxes = stay * TAX_RATE;
  const total = stay + taxes;
  const adults = guests < 0.5 ? 2 : 3;
  const flip = clamp(guests * 2 - (guests < 0.5 ? 0 : 1)); // slide-in progress of the new digit

  const days = Array.from({length: 14}, (_, i) => 15 + i);

  return (
    <div style={{position: 'absolute', inset: 0, width: W, height: H, background: COLORS.ivory, overflow: 'hidden'}}>
      {/* header */}
      <div style={{position: 'absolute', left: 24, top: 60, width: 342, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...entrance(e(0), 16)}}>
        <div style={{width: 42, height: 42, borderRadius: '50%', background: COLORS.white, boxShadow: CARD_SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon name="arrowLeft" size={20} color={INK} stroke={1.8} />
        </div>
        <div style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 26, color: INK}}>Your reservation</div>
        <div style={{width: 42}} />
      </div>

      {/* selected hotel */}
      <div style={{position: 'absolute', left: 24, top: 114, width: 342, height: 80, borderRadius: 26, background: COLORS.white, boxShadow: CARD_SHADOW, ...entrance(e(1), 20)}}>
        <div style={{position: 'absolute', left: 10, top: 10, width: 60, height: 60, borderRadius: 18, overflow: 'hidden'}}>
          <Photo file="hotel.jpg" pos="50% 60%" />
        </div>
        <div style={{position: 'absolute', left: 84, top: 13}}>
          <div style={{fontFamily: FONT.serif, fontWeight: 600, fontSize: 21, lineHeight: '22px', color: INK}}>{AZURE.name}</div>
          <div style={{marginTop: 5, display: 'flex', alignItems: 'center', gap: 5, fontFamily: FONT.sans, fontSize: 11.5, fontWeight: 500, color: INK_60}}>
            <Icon name="pin" size={13} color={COLORS.goldDeep} stroke={1.8} />
            Maldives
            <span style={{opacity: 0.4}}>·</span>
            <Stars n={5} size={11} />
          </div>
          <div style={{marginTop: 5, fontFamily: FONT.sans, fontWeight: 800, fontSize: 11, color: COLORS.goldDeep}}>{roomName}</div>
        </div>
      </div>

      {/* dates */}
      <Label text="DATES" top={210} style={entrance(e(2), 12)} />
      <div style={{position: 'absolute', left: 24, top: 230, width: 342, height: 166, borderRadius: 26, background: COLORS.white, boxShadow: CARD_SHADOW, ...entrance(e(3), 22)}}>
        <div style={{position: 'absolute', left: 16, top: 14, fontFamily: FONT.sans, fontWeight: 800, fontSize: 12, letterSpacing: '0.1em', color: INK}}>MARCH 2027</div>
        <div style={{position: 'absolute', right: 16, top: 10, padding: '5px 11px', borderRadius: 13, background: 'rgba(198,168,117,0.2)', fontFamily: FONT.sans, fontWeight: 800, fontSize: 11.5, color: COLORS.goldDeep}}>
          {nights} nights
        </div>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((w, i) => (
          <div key={i} style={{position: 'absolute', left: 16 + i * CAL_COL, top: 40, width: CAL_COL, textAlign: 'center', fontFamily: FONT.sans, fontWeight: 700, fontSize: 10.5, color: INK_40}}>
            {w}
          </div>
        ))}
      </div>
      {/* range band + day cells (screen space for easy alignment with taps) */}
      {days.map((d) => {
        const c = dayCenter(d);
        const inRange = d > 15 && d < endDay;
        const isStart = d === 15;
        const isEnd = d === endDay;
        const col = (d - 15) % 7;
        const marker = isStart || isEnd;
        const pop = isEnd && endDay === 22 ? clamp(dates * 3 - 1.4) : 1;
        return (
          <React.Fragment key={d}>
            {(inRange || (isStart && endDay > 15) || (isEnd && endDay > 15 && col !== 0)) && (
              <div
                style={{
                  position: 'absolute',
                  left: c.x - CAL_COL / 2 + (isStart ? CAL_COL / 2 : 0),
                  top: c.y - 17,
                  width: isStart || isEnd ? CAL_COL / 2 : CAL_COL,
                  height: 34,
                  background: 'rgba(198,168,117,0.24)',
                  opacity: e(3),
                }}
              />
            )}
            <div
              style={{
                position: 'absolute',
                left: c.x - 18,
                top: c.y - 18,
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: marker ? INK : 'transparent',
                color: marker ? COLORS.ivory : INK,
                fontFamily: FONT.sans,
                fontWeight: marker ? 800 : 600,
                fontSize: 13.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${isEnd ? 0.8 + 0.2 * pop : 1})`,
                opacity: e(3),
                boxShadow: marker ? '0 6px 14px rgba(16,29,43,0.25)' : undefined,
              }}
            >
              {d}
            </div>
          </React.Fragment>
        );
      })}

      {/* guests */}
      <div style={{position: 'absolute', left: 24, top: 410, width: 342, height: 60, borderRadius: 26, background: COLORS.white, boxShadow: CARD_SHADOW, ...entrance(e(5), 20)}}>
        <div style={{position: 'absolute', left: 20, top: 11}}>
          <div style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 14.5, color: INK}}>Guests</div>
          <div style={{marginTop: 3, fontFamily: FONT.sans, fontWeight: 500, fontSize: 11.5, color: INK_60}}>Adults · age 13+</div>
        </div>
        <div style={{position: 'absolute', right: 16, top: 12, display: 'flex', alignItems: 'center', gap: 0}}>
          <div style={{width: 36, height: 36, borderRadius: '50%', border: `1.5px solid ${COLORS.sand}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="minus" size={16} color={INK_60} stroke={2} />
          </div>
          <div style={{position: 'relative', width: 44, height: 30, overflow: 'hidden', textAlign: 'center'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, fontFamily: FONT.serif, fontWeight: 600, fontSize: 26, lineHeight: '30px', color: INK, transform: `translateY(${guests < 0.5 ? -flip * 30 : 0}px)`, opacity: guests < 0.5 ? 1 - flip : 0}}>2</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, fontFamily: FONT.serif, fontWeight: 600, fontSize: 26, lineHeight: '30px', color: INK, transform: `translateY(${guests >= 0.5 ? (1 - flip) * 30 : 30}px)`, opacity: guests >= 0.5 ? flip : 0}}>3</div>
          </div>
          <div style={{width: 36, height: 36, borderRadius: '50%', background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.1 * clamp(guests * 6) * (1 - clamp(guests * 6 - 1))})`}}>
            <Icon name="plus" size={16} color={COLORS.ivory} stroke={2} />
          </div>
        </div>
      </div>

      {/* room */}
      <Label text="ROOM" top={488} style={entrance(e(6), 12)} />
      {AZURE.rooms.slice(0, 2).map((r, i) => {
        const sel = i === 0 ? 1 - room : room;
        return (
          <div
            key={r.id}
            style={{
              position: 'absolute',
              left: 24 + i * 177,
              top: 506,
              width: 165,
              height: 68,
              borderRadius: 24,
              background: COLORS.white,
              boxShadow: CARD_SHADOW,
              border: `1.5px solid rgba(198,168,117,${0.1 + 0.9 * sel})`,
              padding: '12px 14px',
              ...entrance(e(7 + i * 0.4), 20),
            }}
          >
            <div style={{fontFamily: FONT.serif, fontWeight: 600, fontSize: 19, lineHeight: '20px', color: INK}}>{r.name}</div>
            <div style={{marginTop: 7, fontFamily: FONT.sans, fontWeight: 800, fontSize: 12.5, color: COLORS.goldDeep}}>
              {euro(r.price)} <span style={{fontWeight: 500, color: INK_60}}>/ night</span>
            </div>
            <div
              style={{
                position: 'absolute',
                right: 12,
                bottom: 12,
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: GOLD_GRADIENT,
                opacity: sel,
                transform: `scale(${0.5 + 0.5 * sel})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="check" size={13} color={INK} stroke={2.6} />
            </div>
          </div>
        );
      })}

      {/* price breakdown */}
      <div style={{position: 'absolute', left: 28, top: 592, width: 334, ...entrance(e(9), 18)}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT.sans, fontWeight: 500, fontSize: 13.5, color: INK_60}}>
          <span>
            {roomName} × {nights} nights
          </span>
          <span style={{fontWeight: 700, color: INK}}>{euro(stay)}</span>
        </div>
        <div style={{marginTop: 10, display: 'flex', justifyContent: 'space-between', fontFamily: FONT.sans, fontWeight: 500, fontSize: 13.5, color: INK_60}}>
          <span>Taxes & service (12%)</span>
          <span style={{fontWeight: 700, color: INK}}>{euro(taxes)}</span>
        </div>
        <div style={{marginTop: 12, height: 1, background: 'rgba(16,29,43,0.12)'}} />
        <div style={{marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 24, color: INK}}>Total</span>
          <span style={{fontFamily: FONT.serif, fontWeight: 600, fontSize: 34, lineHeight: '34px', color: INK}}>{euro(total)}</span>
        </div>
      </div>

      <div style={{position: 'absolute', left: 24, top: 736, ...entrance(e(10), 20)}}>
        <GoldButton label="Confirm reservation" width={342} press={press} loading={loading} spin={spin} />
      </div>
      <HomeIndicator />
      <StatusBar />
    </div>
  );
};
