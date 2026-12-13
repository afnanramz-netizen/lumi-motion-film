import React, {createContext, useContext} from 'react';

/**
 * The film is a pure function of one number: global time in seconds.
 * `t` is the same in 4K/60fps and 1080p/30fps renders, so every animation is
 * identical in both, and any scene can be rendered on its own via an offset.
 */
type TimeValue = {t: number; fps: number};

const TimeContext = createContext<TimeValue>({t: 0, fps: 30});

export const TimeProvider: React.FC<{value: TimeValue; children: React.ReactNode}> = ({value, children}) => (
  <TimeContext.Provider value={value}>{children}</TimeContext.Provider>
);

export const useT = () => useContext(TimeContext).t;
export const useFilmFps = () => useContext(TimeContext).fps;
