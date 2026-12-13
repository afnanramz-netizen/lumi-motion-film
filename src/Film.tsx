import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {StudioBackground} from './components/StudioBackground';
import {CircleReveal, Veil} from './components/Transition';
import {CUES, MUSIC, musicGain} from './data/audio';
import {FONT} from './data/brand';
import {FILM, IRIS} from './data/timeline';
import {ease, prog} from './lib/motion';
import {TimeProvider} from './lib/time';
import {BookingScene} from './scenes/BookingScene';
import {ConfirmationScene} from './scenes/ConfirmationScene';
import {ExploreScene} from './scenes/ExploreScene';
import {FinalScene} from './scenes/FinalScene';
import {IntroScene} from './scenes/IntroScene';
import {ProductRevealScene} from './scenes/ProductRevealScene';

export type FilmProps = {
  /** design space is always 1920×1080; 2 renders it crisp at 3840×2160 */
  scale: number;
  /** start the film at this many seconds (used to render a single scene) */
  offsetSec: number;
  audio: boolean;
};

const Soundtrack: React.FC<{offsetSec: number}> = ({offsetSec}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      <Audio src={staticFile(`audio/${MUSIC.file}`)} volume={(f) => musicGain(f / fps + offsetSec)} />
      {CUES.map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)} layout="none">
          <Audio src={staticFile(`audio/${c.file}`)} volume={c.volume} />
        </Sequence>
      ))}
    </>
  );
};

/**
 * The entire film. One pure function of global time `t` (seconds), laid out in a
 * 1920×1080 design space and scaled to the output size — so the 4K/60 master and
 * the 1080p/30 preview are the same animation, frame-accurate.
 */
export const Film: React.FC<FilmProps> = ({scale, offsetSec, audio}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps + offsetSec;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <TimeProvider value={{t, fps}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            transform: `scale(${scale})`,
            transformOrigin: '0 0',
            overflow: 'hidden',
            background: '#000',
            fontFamily: FONT.sans,
          }}
        >
          <IntroScene />
          <CircleReveal t={t} start={IRIS.start} end={IRIS.end} center={IRIS.center}>
            {t < 37.7 && (
              <>
                <StudioBackground />
                <ProductRevealScene />
                <ExploreScene />
                <BookingScene />
                <ConfirmationScene />
              </>
            )}
          </CircleReveal>
          <FinalScene />
          <Veil opacity={prog(t, FILM.duration - 1.5, FILM.duration - 0.15, ease.inOut)} />
        </div>
      </TimeProvider>
      {audio ? <Soundtrack offsetSec={offsetSec} /> : null}
    </AbsoluteFill>
  );
};
