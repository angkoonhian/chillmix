import { useState, useCallback, useEffect } from 'react';
import type { ActiveSound } from '../types';
import {
  initAudioMixer,
  playSound,
  stopSound,
  setSoundVolume,
  setMasterVolume,
  stopAll,
} from '../services/audio-mixer';
import { lightImpact } from '../services/haptics';

const DEFAULT_VOLUME = 70;
const DEFAULT_MASTER = 80;

export function useMixer() {
  const [activeSounds, setActiveSounds] = useState<ActiveSound[]>([]);
  const [masterVol, setMasterVol] = useState(DEFAULT_MASTER);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    initAudioMixer();
    setMasterVolume(DEFAULT_MASTER);
  }, []);

  const toggleSound = useCallback((id: string) => {
    lightImpact();
    setActiveSounds((prev) => {
      const existing = prev.find((s) => s.id === id);
      if (existing) {
        stopSound(id);
        const next = prev.filter((s) => s.id !== id);
        if (next.length === 0) setIsPlaying(false);
        return next;
      } else {
        const vol = DEFAULT_VOLUME;
        playSound(id, vol);
        setIsPlaying(true);
        return [...prev, { id, volume: vol }];
      }
    });
  }, []);

  const updateVolume = useCallback((id: string, volume: number) => {
    setSoundVolume(id, volume);
    setActiveSounds((prev) =>
      prev.map((s) => (s.id === id ? { ...s, volume } : s))
    );
  }, []);

  const updateMasterVolume = useCallback((vol: number) => {
    setMasterVolume(vol);
    setMasterVol(vol);
  }, []);

  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => {
      if (prev) {
        stopAll();
      } else {
        setActiveSounds((sounds) => {
          sounds.forEach((s) => playSound(s.id, s.volume));
          return sounds;
        });
      }
      return !prev;
    });
  }, []);

  const loadScene = useCallback((sounds: Array<{ id: string; volume: number }>) => {
    // Stop current sounds
    setActiveSounds((prev) => {
      prev.forEach((s) => stopSound(s.id));
      return [];
    });

    // Start new scene sounds after a short delay for visual effect
    setTimeout(() => {
      setActiveSounds(sounds);
      sounds.forEach((s) => playSound(s.id, s.volume));
      setIsPlaying(true);
    }, 200);
  }, []);

  const stopAllSounds = useCallback(() => {
    stopAll();
    setActiveSounds([]);
    setIsPlaying(false);
  }, []);

  const isActive = useCallback(
    (id: string) => activeSounds.some((s) => s.id === id),
    [activeSounds]
  );

  const getVolume = useCallback(
    (id: string) => activeSounds.find((s) => s.id === id)?.volume ?? DEFAULT_VOLUME,
    [activeSounds]
  );

  return {
    activeSounds,
    masterVol,
    isPlaying,
    toggleSound,
    updateVolume,
    updateMasterVolume,
    togglePlayPause,
    loadScene,
    stopAllSounds,
    isActive,
    getVolume,
  };
}
