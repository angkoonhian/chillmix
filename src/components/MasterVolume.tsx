import { motion } from 'framer-motion';

interface Props {
  masterVol: number;
  isPlaying: boolean;
  activeSoundCount: number;
  onMasterVolChange: (v: number) => void;
  onPlayPause: () => void;
}

export function MasterVolume({
  masterVol,
  isPlaying,
  activeSoundCount,
  onMasterVolChange,
  onPlayPause,
}: Props) {
  return (
    <div className="master-volume">
      <div className="master-volume__row">
        <motion.button
          className={`play-btn ${isPlaying ? 'play-btn--playing' : ''}`}
          onClick={onPlayPause}
          whileTap={{ scale: 0.93 }}
          disabled={activeSoundCount === 0}
          title={isPlaying ? 'Pause all' : 'Resume all'}
        >
          {isPlaying ? '⏸' : '▶'}
        </motion.button>

        <div className="master-volume__slider-wrap">
          <span className="master-volume__label">Master</span>
          <input
            type="range"
            min={0}
            max={100}
            value={masterVol}
            onChange={(e) => onMasterVolChange(Number(e.target.value))}
            className="volume-slider volume-slider--master"
            style={{ accentColor: '#67e8f9' } as React.CSSProperties}
          />
          <span className="master-volume__pct">{masterVol}%</span>
        </div>
      </div>

      {activeSoundCount > 0 && (
        <p className="master-volume__hint">
          {activeSoundCount} sound{activeSoundCount !== 1 ? 's' : ''} active
        </p>
      )}
    </div>
  );
}
