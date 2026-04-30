import { motion } from 'framer-motion';
import { SOUNDS, CATEGORY_LABELS } from '../constants/sounds';
import type { SoundCategory } from '../types';
import { SoundTile } from './SoundTile';

const CATEGORIES: SoundCategory[] = ['nature', 'environment', 'wildlife', 'ambient'];

interface Props {
  isActive: (id: string) => boolean;
  getVolume: (id: string) => number;
  onToggle: (id: string) => void;
  onVolumeChange: (id: string, v: number) => void;
}

export function SoundGrid({ isActive, getVolume, onToggle, onVolumeChange }: Props) {
  return (
    <div className="sound-grid">
      {CATEGORIES.map((cat) => {
        const sounds = SOUNDS.filter((s) => s.category === cat);
        return (
          <motion.div
            key={cat}
            className="sound-grid__category"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="sound-grid__category-label">{CATEGORY_LABELS[cat]}</h3>
            <div className="sound-grid__tiles">
              {sounds.map((sound) => (
                <SoundTile
                  key={sound.id}
                  sound={sound}
                  isActive={isActive(sound.id)}
                  volume={getVolume(sound.id)}
                  onToggle={() => onToggle(sound.id)}
                  onVolumeChange={(v) => onVolumeChange(sound.id, v)}
                />
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
