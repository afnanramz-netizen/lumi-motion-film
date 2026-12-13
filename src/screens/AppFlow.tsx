import React from 'react';
import {Finger} from '../components/Finger';
import {COLORS} from '../data/brand';
import {DESTINATIONS} from '../data/destinations';
import {AZURE} from '../data/hotels';
import {
  D,
  destScroll,
  exploreScroll,
  fingerAt,
  homeScroll,
  hotelCarousel,
  hotelScroll,
  pressAt,
} from '../data/demo';
import {ease, mix, prog} from '../lib/motion';
import {useT} from '../lib/time';
import {BookingScreen} from './BookingScreen';
import {ConfirmationScreen} from './ConfirmationScreen';
import {DEST_LAYOUT, DestinationScreen} from './DestinationScreen';
import {EXPLORE, ExploreScreen, exploreCardTop} from './ExploreScreen';
import {HomeScreen} from './HomeScreen';
import {HOTEL_LAYOUT, HotelScreen} from './HotelScreen';
import {H, Photo, scrim, W} from './ui';

type Rect = {x: number; y: number; w: number; h: number; r: number};

/** Shared-element transition: a photograph that grows from a card into a full hero. */
const SharedImage: React.FC<{p: number; from: Rect; to: Rect; file: string; pos: string; scaleTo?: number}> = ({
  p,
  from,
  to,
  file,
  pos,
  scaleTo = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: mix(p, from.x, to.x),
      top: mix(p, from.y, to.y),
      width: mix(p, from.w, to.w),
      height: mix(p, from.h, to.h),
      borderRadius: mix(p, from.r, to.r),
      overflow: 'hidden',
      boxShadow: `0 ${24 * (1 - p)}px ${44 * (1 - p)}px rgba(16,29,43,${0.22 * (1 - p)})`,
      zIndex: 10,
    }}
  >
    <Photo file={file} pos={pos} scale={mix(p, 1, scaleTo)} />
    <div style={{position: 'absolute', inset: 0, background: scrim(0.4, 0.82), opacity: 1 - p}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,18,28,0.45) 0%, rgba(10,18,28,0) 28%)', opacity: p}} />
  </div>
);

const Layer: React.FC<{children: React.ReactNode; style?: React.CSSProperties; z: number}> = ({children, style, z}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, zIndex: z, overflow: 'hidden', ...style}}>{children}</div>
);

/**
 * The whole LUMI app demo as one continuous screen: Home → Explore → Destination →
 * Hotel → Booking → Confirmation. Used inside the hero phone for scenes 02–05.
 */
export const AppFlow: React.FC = () => {
  const gt = useT();
  const finger = fingerAt(gt);

  // --- Home -----------------------------------------------------------------
  const wake = prog(gt, D.homeWake - 0.2, D.homeWake + 0.9, ease.out);
  const slide = prog(gt, D.exploreSlide.t0, D.exploreSlide.t1, ease.silk);

  // --- Explore --------------------------------------------------------------
  const eScroll = exploreScroll(gt);
  const chip = 2 * prog(eScroll, 250, 430, ease.inOut);
  const typeP = prog(gt, D.typing.t0, D.typing.t1, ease.linear);
  const typed = D.typing.text.slice(0, Math.floor(typeP * D.typing.text.length + 1e-6));
  const focus = prog(gt, D.focus.t0, D.focus.t1, ease.out);
  const expandA = prog(gt, D.expandDest.t0, D.expandDest.t0 + 0.12);
  const pA = prog(gt, D.expandDest.t0, D.expandDest.t1, ease.silk);

  // --- Destination / Hotel -----------------------------------------------------
  const destFade = prog(gt, D.expandDest.t0 + 0.3, D.expandDest.t1, ease.inOut);
  const dScroll = destScroll(gt);
  const liftB = prog(gt, D.expandHotel.t0, D.expandHotel.t0 + 0.12);
  const pB = prog(gt, D.expandHotel.t0, D.expandHotel.t1, ease.silk);
  const hotelFade = prog(gt, D.expandHotel.t0 + 0.3, D.expandHotel.t1, ease.inOut);

  // --- Booking / Confirmation ------------------------------------------------
  const bookSlide = prog(gt, D.bookingSlide.t0, D.bookingSlide.t1, ease.silk);
  const confirmP = prog(gt, D.confirmIn.t0, D.confirmIn.t1, ease.inOut);
  const loading = prog(gt, D.spinner.t0, D.spinner.t0 + 0.25, ease.out) * (1 - confirmP);

  const cardRectA: Rect = {x: EXPLORE.cardX, y: exploreCardTop(0, 0), w: EXPLORE.cardW, h: EXPLORE.cardH, r: 30};
  const heroA: Rect = {...DEST_LAYOUT.hero, r: 0};
  const hc = DEST_LAYOUT.hotelCard;
  const cardRectB: Rect = {x: hc.x, y: hc.y - D.destFlick.to, w: hc.w, h: hc.h, r: 28};
  const heroB: Rect = {...HOTEL_LAYOUT.hero, r: 0};

  return (
    <div style={{position: 'absolute', inset: 0, width: W, height: H, background: COLORS.ivory, overflow: 'hidden'}}>
      {/* 1 · HOME */}
      {gt < D.exploreSlide.t1 + 0.1 && (
        <Layer
          z={1}
          style={{
            opacity: wake,
            transform: `translate(${-slide * 70}px, ${(1 - wake) * 110}px) scale(${1.07 - 0.07 * wake})`,
            filter: slide > 0 ? `brightness(${1 - 0.28 * slide})` : undefined,
          }}
        >
          <HomeScreen t={gt - D.homeWake} scroll={homeScroll(gt)} />
        </Layer>
      )}

      {/* 2 · EXPLORE */}
      {gt >= D.exploreSlide.t0 - 0.05 && gt < D.expandDest.t1 + 0.2 && (
        <Layer
          z={2}
          style={{
            transform: `translateX(${(1 - slide) * W}px)`,
            boxShadow: slide < 1 ? '-24px 0 50px rgba(10,18,28,0.25)' : undefined,
          }}
        >
          <ExploreScreen t={gt - D.E0} scroll={eScroll} chip={chip} focus={focus} typed={typed} expand={expandA} />
        </Layer>
      )}

      {/* 3 · DESTINATION */}
      {gt >= D.expandDest.t0 + 0.2 && gt < D.expandHotel.t1 + 0.2 && (
        <Layer z={3} style={{opacity: destFade}}>
          <DestinationScreen
            t={gt - D.D0}
            scroll={dScroll}
            hideHero={gt < D.expandDest.t1}
            press={pressAt(gt, D.tapHotel)}
            lift={liftB}
          />
        </Layer>
      )}
      {gt >= D.expandDest.t0 && gt < D.expandDest.t1 && (
        <SharedImage p={pA} from={cardRectA} to={heroA} file={DESTINATIONS.maldives.image} pos={DESTINATIONS.maldives.imagePos} />
      )}

      {/* 4 · HOTEL */}
      {gt >= D.expandHotel.t0 + 0.2 && gt < D.bookingSlide.t1 + 0.2 && (
        <Layer z={5} style={{opacity: hotelFade, filter: bookSlide > 0 ? `brightness(${1 - 0.3 * bookSlide})` : undefined}}>
          <HotelScreen
            t={gt - D.H0}
            scroll={hotelScroll(gt)}
            carousel={hotelCarousel(gt)}
            press={pressAt(gt, D.tapReserve)}
            hideHero={gt < D.expandHotel.t1}
          />
        </Layer>
      )}
      {gt >= D.expandHotel.t0 && gt < D.expandHotel.t1 && (
        <SharedImage p={pB} from={cardRectB} to={heroB} file={AZURE.images[0].file} pos={AZURE.images[0].pos} scaleTo={1.12} />
      )}

      {/* 5 · BOOKING */}
      {gt >= D.bookingSlide.t0 - 0.05 && gt < D.confirmIn.t1 + 0.1 && (
        <Layer
          z={6}
          style={{
            transform: `translateY(${(1 - bookSlide) * H}px) translateY(${-confirmP * 40}px)`,
            opacity: 1 - confirmP,
            boxShadow: bookSlide < 1 ? '0 -26px 60px rgba(10,18,28,0.3)' : undefined,
            borderRadius: bookSlide < 1 ? '34px 34px 0 0' : 0,
          }}
        >
          <BookingScreen
            t={gt - D.B0}
            dates={prog(gt, D.dates.t0, D.dates.t1, ease.inOut)}
            guests={prog(gt, D.guests.t0, D.guests.t1, ease.inOut)}
            room={prog(gt, D.room.t0, D.room.t1, ease.inOut)}
            press={pressAt(gt, D.tapConfirm)}
            loading={loading}
            spin={(gt - D.spinner.t0) * 560}
          />
        </Layer>
      )}

      {/* 6 · CONFIRMATION */}
      {gt >= D.confirmIn.t0 && (
        <Layer z={7} style={{opacity: confirmP, transform: `scale(${1.035 - 0.035 * confirmP})`}}>
          <ConfirmationScreen t={gt - D.C0} />
        </Layer>
      )}

      {finger && (
        <div style={{position: 'absolute', inset: 0, zIndex: 60}}>
          <Finger state={finger} />
        </div>
      )}
    </div>
  );
};
