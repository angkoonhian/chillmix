import { useContext } from 'react';
import { motion } from 'framer-motion';
import { StreakBadge } from '../components/StreakBadge';
import { AppContext } from '../App';

export function SettingsPage() {
  const { streak } = useContext(AppContext);

  return (
    <motion.div
      className="page settings-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Your calm journey</p>
      </header>

      <section className="settings-section">
        <h2 className="settings-section__label">Calm Streak</h2>
        <StreakBadge streak={streak.streak} />
        <p className="settings-hint">
          Listen for 5+ minutes each day to build your streak.
        </p>
      </section>

      <section className="settings-section">
        <h2 className="settings-section__label">About</h2>
        <div className="settings-card">
          <div className="settings-row">
            <span className="settings-row__label">App</span>
            <span className="settings-row__value">ChillMix</span>
          </div>
          <div className="settings-row">
            <span className="settings-row__label">Version</span>
            <span className="settings-row__value">0.1.0</span>
          </div>
          <div className="settings-row">
            <span className="settings-row__label">Sounds</span>
            <span className="settings-row__value">16 ambient</span>
          </div>
          <div className="settings-row">
            <span className="settings-row__label">Scenes</span>
            <span className="settings-row__value">6 pre-mixed</span>
          </div>
        </div>
      </section>

      <section className="settings-section">
        <h2 className="settings-section__label">Why Free?</h2>
        <div className="settings-card settings-card--info">
          <p>
            Calm charges $70/yr. We think ambient sounds should be free.
            ChillMix is supported by unobtrusive ads — never during your
            relaxation session, only on scene changes.
          </p>
        </div>
      </section>

      <section className="settings-section">
        <h2 className="settings-section__label">Sound Sources</h2>
        <div className="settings-card settings-card--info">
          <p>
            All sounds are royalty-free. See <code>SOUNDS-SPEC.md</code> in the
            project repo for attribution and sourcing details.
          </p>
        </div>
      </section>
    </motion.div>
  );
}
