import { motion } from 'framer-motion';
import type { Scene } from '../types';
import { SOUND_MAP } from '../constants/sounds';

interface Props {
  scene: Scene;
  onLoad: (scene: Scene) => void;
  onUnlockPremium: (scene: Scene) => void;
  isUnlocked: boolean;
}

export function SceneCard({ scene, onLoad, onUnlockPremium, isUnlocked }: Props) {
  const isPremiumLocked = scene.isPremium && !isUnlocked;

  const handleClick = () => {
    if (isPremiumLocked) {
      onUnlockPremium(scene);
    } else {
      onLoad(scene);
    }
  };

  return (
    <motion.div
      className={`scene-card ${isPremiumLocked ? 'scene-card--locked' : ''}`}
      onClick={handleClick}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="scene-card__header">
        <span className="scene-card__emoji">{scene.emoji}</span>
        {isPremiumLocked && <span className="scene-card__lock">🔒</span>}
        {!isPremiumLocked && scene.isPremium && (
          <span className="scene-card__premium-badge">Unlocked</span>
        )}
      </div>

      <h3 className="scene-card__name">{scene.name}</h3>
      <p className="scene-card__desc">{scene.description}</p>

      <div className="scene-card__sounds">
        {scene.sounds.map((s) => {
          const sound = SOUND_MAP[s.id];
          return sound ? (
            <span key={s.id} className="scene-card__sound-chip">
              {sound.emoji} {sound.name}
            </span>
          ) : null;
        })}
      </div>

      {isPremiumLocked ? (
        <span className="scene-card__cta">Watch ad to try →</span>
      ) : (
        <span className="scene-card__cta">Load scene →</span>
      )}
    </motion.div>
  );
}
