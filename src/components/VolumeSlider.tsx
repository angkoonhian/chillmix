import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  volume: number;
  onChange: (v: number) => void;
  accent?: string;
}

export function VolumeSlider({ volume, onChange, accent = '#67e8f9' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      style={{ overflow: 'hidden', padding: '4px 8px 2px' }}
    >
      <input
        type="range"
        min={0}
        max={100}
        value={volume}
        onChange={(e) => onChange(Number(e.target.value))}
        style={
          {
            width: '100%',
            accentColor: accent,
            cursor: 'pointer',
          } as React.CSSProperties
        }
        className="volume-slider"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
      />
    </motion.div>
  );
}
