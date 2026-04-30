import { motion } from 'framer-motion';
import type { TimerPreset } from '../types';

const PRESETS: Array<{ label: string; value: TimerPreset }> = [
  { label: '15m', value: 15 },
  { label: '30m', value: 30 },
  { label: '45m', value: 45 },
  { label: '1h', value: 60 },
  { label: '2h', value: 120 },
];

interface Props {
  onSelect: (minutes: number) => void;
  activeMinutes?: number;
}

export function TimerPresets({ onSelect, activeMinutes }: Props) {
  return (
    <div className="timer-presets">
      {PRESETS.map((p) => (
        <motion.button
          key={p.value}
          className={`timer-preset-btn ${activeMinutes === p.value ? 'timer-preset-btn--active' : ''}`}
          onClick={() => onSelect(p.value)}
          whileTap={{ scale: 0.94 }}
        >
          {p.label}
        </motion.button>
      ))}
    </div>
  );
}
