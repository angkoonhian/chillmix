import { createContext, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { MixerPage } from './pages/MixerPage';
import { ScenesPage } from './pages/ScenesPage';
import { TimerPage } from './pages/TimerPage';
import { SettingsPage } from './pages/SettingsPage';
import { NavBar } from './components/NavBar';

import { useMixer } from './hooks/useMixer';
import { useTimer } from './hooks/useTimer';
import { useStreak } from './hooks/useStreak';
import { initAds } from './services/ads';
import type { TimerState } from './types';

// ─── Shared context ───────────────────────────────────────────────────────────

interface AppContextType {
  mixer: ReturnType<typeof useMixer>;
  timer: ReturnType<typeof useTimer>;
  streak: ReturnType<typeof useStreak>;
  timerState: TimerState;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const location = useLocation();
  const mixer = useMixer();
  const streak = useStreak();

  const timer = useTimer(() => {
    // Timer expired — sounds already faded out by timer service
    mixer.stopAllSounds();
    streak.markSessionEnd();
  });

  // Track session for streak
  useEffect(() => {
    if (mixer.isPlaying) {
      streak.markSessionStart();
    } else {
      streak.markSessionEnd();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mixer.isPlaying]);

  // Initialise ad network once
  useEffect(() => {
    initAds();
  }, []);

  return (
    <AppContext.Provider
      value={{ mixer, timer, streak, timerState: timer.timerState }}
    >
      <div className="app-shell">
        <div className="page-container">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<MixerPage />} />
              <Route path="/scenes" element={<ScenesPage />} />
              <Route path="/timer" element={<TimerPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </AnimatePresence>
        </div>

        <NavBar />
      </div>
    </AppContext.Provider>
  );
}
