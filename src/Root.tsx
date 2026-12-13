import React from 'react';
import {Composition} from 'remotion';
import './lib/fonts';
import {Film, FilmProps} from './Film';
import {FILM, SCENES, SceneKey} from './data/timeline';

const SCENE_COMPS: Array<{id: string; key: SceneKey; offset: number; dur: number}> = [
  {id: 'Scene01-Intro', key: 'intro', offset: 0, dur: SCENES.intro.to + 0.2},
  {id: 'Scene02-ProductReveal', key: 'reveal', offset: 4.2, dur: SCENES.reveal.to - 4.2},
  {id: 'Scene03-Explore', key: 'explore', offset: SCENES.explore.from, dur: SCENES.explore.to - SCENES.explore.from},
  {id: 'Scene04-Booking', key: 'booking', offset: SCENES.booking.from, dur: SCENES.booking.to - SCENES.booking.from},
  {id: 'Scene05-Confirmation', key: 'confirm', offset: SCENES.confirm.from, dur: SCENES.confirm.to - SCENES.confirm.from},
  {id: 'Scene06-Final', key: 'final', offset: 36.2, dur: FILM.duration - 36.2},
];

export const RemotionRoot: React.FC = () => (
  <>
    {/* 3840×2160 @ 60 fps — the master. Same 1920×1080 design, scaled ×2 (crisp vectors, full-res photos). */}
    <Composition
      id="LumiFinal"
      component={Film}
      width={3840}
      height={2160}
      fps={60}
      durationInFrames={FILM.duration * 60}
      defaultProps={{scale: 2, offsetSec: 0, audio: true} satisfies FilmProps}
    />
    {/* 1920×1080 @ 30 fps — fast preview render */}
    <Composition
      id="LumiPreview"
      component={Film}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={FILM.duration * 30}
      defaultProps={{scale: 1, offsetSec: 0, audio: true} satisfies FilmProps}
    />
    {/* Single-scene debug compositions (1080p/30, silent) — `npm run render:scene -- explore` */}
    {SCENE_COMPS.map((s) => (
      <Composition
        key={s.id}
        id={s.id}
        component={Film}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={Math.round(s.dur * 30)}
        defaultProps={{scale: 1, offsetSec: s.offset, audio: false} satisfies FilmProps}
      />
    ))}
  </>
);
