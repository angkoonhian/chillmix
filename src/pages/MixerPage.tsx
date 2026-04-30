import { useContext } from 'react';
import { motion } from 'framer-motion';
import { SoundGrid } from '../components/SoundGrid';
import { MasterVolume } from '../components/MasterVolume';
import { AdBanner } from '../components/AdBanner';
import { AppContext } from '../App';

export function MixerPage() {
  const { mixer, timerState } = useContext(AppContext);

  return (
    <motion.div
      className="page mixer-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="page-header">
        <h1 className="page-title">ChillMix</h1>
        <p className="page-subtitle">Build your perfect sound</p>
        {timerState.isRunning && (
          <motion.div
            className="timer-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            ⏱️ {formatRemaining(timerState.remainingSeconds)}
          </motion.div>
        )}
      </header>

      <MasterVolume
        masterVol={mixer.masterVol}
        isPlaying={mixer.isPlaying}
        activeSoundCount={mixer.activeSounds.length}
        onMasterVolChange={mixer.updateMasterVolume}
        onPlayPause={mixer.togglePlayPause}
      />

      <SoundGrid
        isActive={mixer.isActive}
        getVolume={mixer.getVolume}
        onToggle={mixer.toggleSound}
        onVolumeChange={mixer.updateVolume}
      />

      <AdBanner />
    </motion.div>
  );
}

function formatRemaining(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
