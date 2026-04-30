import type { Scene } from '../types';

export const SCENES: Scene[] = [
  {
    id: 'rainy-coffee-shop',
    name: 'Rainy Coffee Shop',
    description: 'Warm indoors while rain falls outside',
    emoji: '☕',
    isPremium: false,
    sounds: [
      { id: 'rain', volume: 40 },
      { id: 'cafe', volume: 30 },
      { id: 'fireplace', volume: 30 },
    ],
  },
  {
    id: 'ocean-sunset',
    name: 'Ocean Sunset',
    description: 'Waves, breeze, and distant birdsong',
    emoji: '🌅',
    isPremium: false,
    sounds: [
      { id: 'ocean', volume: 50 },
      { id: 'wind', volume: 25 },
      { id: 'birds', volume: 25 },
    ],
  },
  {
    id: 'thunderstorm',
    name: 'Thunderstorm',
    description: 'Heavy rain and distant thunder',
    emoji: '⛈️',
    isPremium: false,
    sounds: [
      { id: 'heavy-rain', volume: 40 },
      { id: 'thunder', volume: 40 },
      { id: 'wind', volume: 20 },
    ],
  },
  {
    id: 'forest-morning',
    name: 'Forest Morning',
    description: 'Birds, flowing water, and gentle wind',
    emoji: '🌲',
    isPremium: true,
    sounds: [
      { id: 'birds', volume: 40 },
      { id: 'river', volume: 35 },
      { id: 'wind', volume: 25 },
    ],
  },
  {
    id: 'night-garden',
    name: 'Night Garden',
    description: 'Crickets, frogs, and a distant owl',
    emoji: '🌙',
    isPremium: true,
    sounds: [
      { id: 'crickets', volume: 40 },
      { id: 'frogs', volume: 35 },
      { id: 'owl', volume: 25 },
    ],
  },
  {
    id: 'cozy-train',
    name: 'Cozy Train',
    description: 'Rhythmic journey through the rain',
    emoji: '🚂',
    isPremium: true,
    sounds: [
      { id: 'train', volume: 40 },
      { id: 'rain', volume: 35 },
      { id: 'deep-hum', volume: 25 },
    ],
  },
];
