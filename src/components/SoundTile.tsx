import { AnimatePresence, motion } from 'framer-motion';
import type { Sound } from '../types';
import { VolumeSlider } from './VolumeSlider';

interface Props {
  sound: Sound;
  isActive: boolean;
  volume: number;
  onToggle: () => void;
  onVolumeChange: (v: number) => void;
}

export function SoundTile({ sound, isActive, volume, onToggle, onVolumeChange }: Props) {
  return (
    <motion.div
      className={`sound-tile ${isActive ? 'sound-tile--active' : ''}`}
      onClick={onToggle}
      whileTap={{ scale: 0.96 }}
      layout
    >
      <motion.div
        className="sound-tile__emoji"
        animate={
          isActive
            ? {
                scale: [1, 1.08, 1],
                transition: {
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }
            : { scale: 1 }
        }
      >
        {sound.emoji}
      </motion.div>

      <span className="sound-tile__name">{sound.name}</span>

      {isActive && (
        <motion.div
          className="sound-tile__active-dot"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <AnimatePresence>
        {isActive && (
          <VolumeSlider volume={volume} onChange={onVolumeChange} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
