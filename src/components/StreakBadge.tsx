import { motion } from 'framer-motion';
import type { StreakData } from '../types';

interface Props {
  streak: StreakData;
}

export function StreakBadge({ streak }: Props) {
  if (streak.currentStreak === 0) {
    return (
      <div className="streak-badge streak-badge--empty">
        <span className="streak-badge__emoji">🌱</span>
        <div>
          <p className="streak-badge__label">Start your calm streak</p>
          <p className="streak-badge__sub">Listen for 5+ min to begin</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="streak-badge"
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <motion.span
        className="streak-badge__emoji"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        🔥
      </motion.span>
      <div>
        <p className="streak-badge__count">{streak.currentStreak}-day calm streak</p>
        <p className="streak-badge__sub">{streak.totalDays} total calm day{streak.totalDays !== 1 ? 's' : ''}</p>
      </div>
    </motion.div>
  );
}
