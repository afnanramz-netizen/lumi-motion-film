import React from 'react';
import {COLORS, FONT} from '../data/brand';
import {Destination, euro} from '../data/destinations';
import {GlassButton, Photo, scrim} from '../screens/ui';
import {Icon} from './Icon';

type Props = {
  destination: Destination;
  x: number;
  y: number;
  width: number;
  height: number;
  /** 0–1 entrance progress (spring) — fades and slides the card up */
  enter: number;
  /** 0–1 reveal wipe (the card unmasks from the top, photo settles from a slight zoom) */
  reveal: number;
  /** 0–1 the photo is lifting into a shared-element transition: hide the card's own content */
  lifting?: number;
};

/**
 * Large photographic destination card used in the Explore list:
 * place pill, favourite button, serif name, rating and nightly price over a bottom scrim.
 */
export const DestinationCard: React.FC<Props> = ({destination: d, x, y, width, height, enter, reveal, lifting = 0}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y + (1 - enter) * 70,
      width,
      height,
      borderRadius: 30,
      overflow: 'hidden',
      boxShadow: '0 22px 44px rgba(16,29,43,0.2)',
      opacity: Math.min(1, enter * 1.8),
      clipPath: `inset(${(1 - reveal) * 100}% 0 0 0 round 30px)`,
    }}
  >
    <div style={{position: 'absolute', inset: 0, opacity: 1 - lifting}}>
      <Photo file={d.image} pos={d.imagePos} scale={1.32 - 0.27 * reveal} />
      <div style={{position: 'absolute', inset: 0, background: scrim(0.42, 0.82)}} />
      <div
        style={{
          position: 'absolute',
          left: 16,
          top: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '7px 12px 7px 9px',
          borderRadius: 16,
          background: 'rgba(16,29,43,0.42)',
          color: '#fff',
          fontFamily: FONT.sans,
          fontWeight: 700,
          fontSize: 11.5,
        }}
      >
        <Icon name="pin" size={14} color={COLORS.goldLight} stroke={1.9} />
        {d.place}
      </div>
      <GlassButton icon="heart" size={38} style={{position: 'absolute', right: 16, top: 14}} />
      <div style={{position: 'absolute', left: 20, right: 20, bottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        <div>
          <div style={{fontFamily: FONT.serif, fontWeight: 500, fontSize: 40, lineHeight: '38px', color: '#fff'}}>{d.name}</div>
          <div style={{marginTop: 8, display: 'flex', alignItems: 'center', gap: 6, fontFamily: FONT.sans, fontWeight: 600, fontSize: 12, color: 'rgba(255,255,255,0.86)'}}>
            {d.country}
            <span style={{opacity: 0.5}}>·</span>
            <Icon name="star" size={12} color={COLORS.gold} fill={COLORS.gold} stroke={1} />
            {d.rating} ({d.reviews})
          </div>
        </div>
        <div style={{textAlign: 'right'}}>
          <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 10.5, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.7)'}}>FROM</div>
          <div style={{fontFamily: FONT.serif, fontWeight: 600, fontSize: 28, lineHeight: '28px', color: COLORS.goldLight}}>
            {euro(d.priceFrom)}
            <span style={{fontFamily: FONT.sans, fontWeight: 500, fontSize: 11, color: 'rgba(255,255,255,0.7)'}}> /night</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);
