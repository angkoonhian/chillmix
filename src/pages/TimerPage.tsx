import { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TimerRing } from '../components/TimerRing';
import { TimerPresets } from '../components/TimerPresets';
import { AppContext } from '../App';

export function TimerPage() {
  const { timer } = useContext(AppContext);
  const [fadeOut, setFadeOut] = useState(true);
  const [customMinutes, setCustomMinutes] = useState('');
  const [activePreset, setActivePreset] = useState<number | undefined>(undefined);

  const handlePreset = (minutes: number) => {
    setActivePreset(minutes);
    setCustomMinutes('');
    timer.start(minutes * 60, fadeOut);
  };

  const handleCustom = () => {
    const mins = parseInt(customMinutes, 10);
    if (isNaN(mins) || mins < 1) return;
    setActivePreset(undefined);
    timer.start(mins * 60, fadeOut);
  };

  const handleCancel = () => {
    timer.cancel();
    setActivePreset(undefined);
  };

  return (
    <motion.div
      className="page timer-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="page-header">
        <h1 className="page-title">Sleep Timer</h1>
        <p className="page-subtitle">Sounds will stop automatically</p>
      </header>

      <div className="timer-ring-wrap">
        <AnimatePresence mode="wait">
          {timer.timerState.isRunning ? (
            <motion.div
              key="running"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <TimerRing
                progress={timer.progress}
                remainingSeconds={timer.timerState.remainingSeconds}
              />
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              className="timer-idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <span className="timer-idle__emoji">⏱️</span>
              <p className="timer-idle__text">No timer set</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="timer-controls">
        <h3 className="timer-controls__label">Quick set</h3>
        <TimerPresets
          onSelect={handlePreset}
          activeMinutes={timer.timerState.isRunning ? activePreset : undefined}
        />

        <div className="timer-custom">
          <input
            type="number"
            className="timer-custom__input"
            placeholder="Custom minutes"
            value={customMinutes}
            min={1}
            max={480}
            onChange={(e) => setCustomMinutes(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCustom()}
          />
          <motion.button
            className="btn btn--amber"
            onClick={handleCustom}
            whileTap={{ scale: 0.95 }}
            disabled={!customMinutes}
          >
            Set
          </motion.button>
        </div>

        <div className="timer-fade-toggle">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={fadeOut}
              onChange={(e) => setFadeOut(e.target.checked)}
            />
            <span className="toggle-track" />
            <span className="toggle-text">Fade out over 30 seconds</span>
          </label>
        </div>

        {timer.timerState.isRunning && (
          <motion.button
            className="btn btn--ghost"
            onClick={handleCancel}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Cancel timer
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
