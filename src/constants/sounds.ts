import type { Sound } from '../types';

export const SOUNDS: Sound[] = [
  // Nature
  { id: 'rain', name: 'Rain', emoji: '🌧️', file: '/sounds/rain.mp3', category: 'nature' },
  { id: 'heavy-rain', name: 'Heavy Rain', emoji: '🌊', file: '/sounds/heavy-rain.mp3', category: 'nature' },
  { id: 'thunder', name: 'Thunder', emoji: '⛈️', file: '/sounds/thunder.mp3', category: 'nature' },
  { id: 'ocean', name: 'Ocean Waves', emoji: '🏄', file: '/sounds/ocean.mp3', category: 'nature' },
  { id: 'river', name: 'River', emoji: '💧', file: '/sounds/river.mp3', category: 'nature' },
  { id: 'wind', name: 'Wind', emoji: '💨', file: '/sounds/wind.mp3', category: 'nature' },

  // Environment
  { id: 'fireplace', name: 'Fireplace', emoji: '🔥', file: '/sounds/fireplace.mp3', category: 'environment' },
  { id: 'cafe', name: 'Cafe Chatter', emoji: '☕', file: '/sounds/cafe.mp3', category: 'environment' },
  { id: 'city-night', name: 'City Night', emoji: '🌃', file: '/sounds/city-night.mp3', category: 'environment' },
  { id: 'train', name: 'Train Journey', emoji: '🚂', file: '/sounds/train.mp3', category: 'environment' },

  // Wildlife
  { id: 'birds', name: 'Birds', emoji: '🐦', file: '/sounds/birds.mp3', category: 'wildlife' },
  { id: 'crickets', name: 'Crickets', emoji: '🦗', file: '/sounds/crickets.mp3', category: 'wildlife' },
  { id: 'frogs', name: 'Frogs', emoji: '🐸', file: '/sounds/frogs.mp3', category: 'wildlife' },
  { id: 'owl', name: 'Owl Hooting', emoji: '🦉', file: '/sounds/owl.mp3', category: 'wildlife' },

  // Ambient
  { id: 'white-noise', name: 'White Noise', emoji: '📡', file: '/sounds/white-noise.mp3', category: 'ambient' },
  { id: 'deep-hum', name: 'Deep Hum', emoji: '🎵', file: '/sounds/deep-hum.mp3', category: 'ambient' },
];

export const SOUND_MAP: Record<string, Sound> = Object.fromEntries(
  SOUNDS.map((s) => [s.id, s])
);

export const CATEGORY_LABELS: Record<string, string> = {
  nature: 'Nature',
  environment: 'Environment',
  wildlife: 'Wildlife',
  ambient: 'Ambient',
};
