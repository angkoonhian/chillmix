import { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { SCENES } from '../constants/scenes';
import { SceneCard } from '../components/SceneCard';
import { AppContext } from '../App';
import { showInterstitial, showRewarded } from '../services/ads';
import type { Scene } from '../types';

export function ScenesPage() {
  const { mixer } = useContext(AppContext);
  const navigate = useNavigate();
  const [unlockedScenes, setUnlockedScenes] = useState<Set<string>>(new Set());
  const [loadingScene, setLoadingScene] = useState<string | null>(null);

  const handleLoad = async (scene: Scene) => {
    setLoadingScene(scene.id);
    await showInterstitial(); // natural moment — user requested a scene change
    mixer.loadScene(scene.sounds);
    setLoadingScene(null);
    navigate('/');
  };

  const handleUnlockPremium = async (scene: Scene) => {
    const rewarded = await showRewarded();
    if (rewarded) {
      setUnlockedScenes((prev) => new Set([...prev, scene.id]));
    } else {
      // Dev/web fallback — show modal-style unlock anyway
      const ok = window.confirm(
        `Watch an ad to unlock "${scene.name}"?\n\n(Ad system not configured — unlocking for free in dev mode)`
      );
      if (ok) {
        setUnlockedScenes((prev) => new Set([...prev, scene.id]));
      }
    }
  };

  const freeScenes = SCENES.filter((s) => !s.isPremium);
  const premiumScenes = SCENES.filter((s) => s.isPremium);

  return (
    <motion.div
      className="page scenes-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="page-header">
        <h1 className="page-title">Scenes</h1>
        <p className="page-subtitle">Pre-mixed sound environments</p>
      </header>

      <section className="scenes-section">
        <h2 className="scenes-section__label">Free</h2>
        <div className="scenes-grid">
          {freeScenes.map((scene) => (
            <SceneCard
              key={scene.id}
              scene={scene}
              isUnlocked={true}
              onLoad={handleLoad}
              onUnlockPremium={handleUnlockPremium}
            />
          ))}
        </div>
      </section>

      <section className="scenes-section">
        <h2 className="scenes-section__label">Premium — Watch ad to try</h2>
        <div className="scenes-grid">
          {premiumScenes.map((scene) => (
            <SceneCard
              key={scene.id}
              scene={scene}
              isUnlocked={unlockedScenes.has(scene.id)}
              onLoad={handleLoad}
              onUnlockPremium={handleUnlockPremium}
            />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {loadingScene && (
          <motion.div
            className="scene-loading-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="scene-loading-spinner" />
            <p>Loading scene…</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
