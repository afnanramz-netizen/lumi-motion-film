import React from 'react';
import {interpolate} from 'remotion';
import {DestinationCard} from '../components/DestinationCard';
import {Icon} from '../components/Icon';
import {COLORS, FONT, GOLD_GRADIENT} from '../data/brand';
import {DESTINATIONS, euro} from '../data/destinations';
import {mixColor} from '../lib/color';
import {clamp, ease, prog, spr} from '../lib/motion';
import {useFilmFps} from '../lib/time';
import {BottomNav, CARD_SHADOW, entrance, GlassButton, H, INK, INK_40, INK_60, Photo, scrim, StatusBar, W} from './ui';

export const EXPLORE = {
  cardX: 24,
  cardW: 342,
  cardH: 292,
  firstY: 260,
  pitch: 316,
  chipsY: 196,
};
export const exploreCardTop = (i: number, scroll: number) => EXPLORE.firstY + i * EXPLORE.pitch - scroll;

const CARDS = [DESTINATIONS.maldives, DESTINATIONS.santorini, DESTINATIONS.kyoto];
const CHIPS = ['Beaches', 'Mountains', 'Cities', 'Experiences'];
const CELL_W = [76, 94, 66, 106];
const CELL_X = [0, 76, 170, 236];

type Props = {
  t: number;
  scroll?: number;
  /** fractional selected category: 0 Beaches … 3 Experiences */
  chip?: number;
  focus?: number;
  typed?: string;
  /** 0–1: card 0 is lifting into the destination screen (hide its own photo) */
  expand?: number;
};

/** SCREEN 2 — EXPLORE. */
export const ExploreScreen: React.FC<Props> = ({t, scroll = 0, chip = 0, focus = 0, typed = '', expand = 0}) => {
  const fps = useFilmFps();
  const pillX = interpolate(chip, [0, 1, 2, 3], CELL_X, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pillW = interpolate(chip, [0, 1, 2, 3], CELL_W, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const caretOn = Math.floor(t * 2) % 2 === 0;
  const typingDone = typed.length >= 7;

  return (
    <div style={{position: 'absolute', inset: 0, width: W, height: H, background: COLORS.ivory, overflow: 'hidden'}}>
      {/* destination cards */}
      {CARDS.map((d, i) => {
        const e = spr(t, 0.45 + i * 0.16, fps);
        const mask = prog(t, 0.5 + i * 0.16, 1.5 + i * 0.16, ease.out);
        const top = exploreCardTop(i, scroll);
        const lifting = i === 0 ? expand : 0;
        return (
          <DestinationCard
            key={d.id}
            destination={d}
            x={EXPLORE.cardX}
            y={top}
            width={EXPLORE.cardW}
            height={EXPLORE.cardH}
            enter={e}
            reveal={mask}
            lifting={lifting}
          />
        );
      })}

      {/* sticky header */}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 252, background: COLORS.ivory, zIndex: 20}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 252, height: 18, background: 'linear-gradient(180deg, rgba(246,242,234,1), rgba(246,242,234,0))'}} />
        <div style={{position: 'absolute', left: 24, top: 60, ...entrance(spr(t, 0.1, fps), 16)}}>
          <div style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 40, lineHeight: '42px', color: INK, letterSpacing: '-0.01em'}}>Explore</div>
          <div style={{marginTop: 3, fontFamily: FONT.sans, fontWeight: 500, fontSize: 13, color: INK_60}}>Handpicked for the way you travel</div>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 24,
            top: 64,
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: COLORS.white,
            boxShadow: CARD_SHADOW,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...entrance(spr(t, 0.16, fps), 16),
          }}
        >
          <Icon name="sliders" size={20} color={INK} />
        </div>

        {/* search */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 132,
            width: 342,
            height: 52,
            borderRadius: 26,
            background: COLORS.white,
            border: `1.5px solid ${mixColor(COLORS.sand, COLORS.gold, focus)}`,
            boxShadow: `0 ${6 + 6 * focus}px ${20 + 14 * focus}px rgba(198,168,117,${0.12 + 0.3 * focus})`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px 0 20px',
            gap: 12,
            ...entrance(spr(t, 0.22, fps), 16),
            transform: `translateY(${(1 - spr(t, 0.22, fps)) * 16}px) scale(${1 + 0.012 * focus})`,
          }}
        >
          <Icon name="search" size={20} color={focus > 0.4 ? COLORS.goldDeep : INK_60} />
          <div style={{flex: 1, display: 'flex', alignItems: 'center', fontFamily: FONT.sans, fontWeight: typed ? 600 : 500, fontSize: 15, color: typed ? INK : INK_40}}>
            {typed || 'Search destinations'}
            {focus > 0.5 && caretOn && !typingDone && <span style={{display: 'inline-block', width: 1.5, height: 19, marginLeft: 2, background: COLORS.goldDeep}} />}
          </div>
          {typingDone && (
            <div style={{padding: '5px 10px', borderRadius: 12, background: 'rgba(198,168,117,0.2)', fontFamily: FONT.sans, fontWeight: 800, fontSize: 11, color: COLORS.goldDeep}}>3 places</div>
          )}
        </div>

        {/* category selector */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: EXPLORE.chipsY,
            width: 342,
            height: 42,
            borderRadius: 21,
            background: 'rgba(222,210,189,0.5)',
            ...entrance(spr(t, 0.3, fps), 16),
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: pillX + 3,
              top: 3,
              width: pillW - 6,
              height: 36,
              borderRadius: 18,
              background: INK,
              boxShadow: '0 6px 14px rgba(16,29,43,0.25)',
            }}
          />
          {CHIPS.map((c, i) => (
            <div
              key={c}
              style={{
                position: 'absolute',
                left: CELL_X[i],
                top: 0,
                width: CELL_W[i],
                height: 42,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT.sans,
                fontWeight: 700,
                fontSize: 12.5,
                color: mixColor(INK, COLORS.ivory, clamp(1 - Math.abs(chip - i) * 1.3)),
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>

      <StatusBar />
      <BottomNav active={1} />
    </div>
  );
};
