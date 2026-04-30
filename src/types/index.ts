export type SoundCategory = 'nature' | 'environment' | 'wildlife' | 'ambient';

export interface Sound {
  id: string;
  name: string;
  emoji: string;
  file: string;
  category: SoundCategory;
}

export interface ActiveSound {
  id: string;
  volume: number; // 0–100
}

export interface Scene {
  id: string;
  name: string;
  description: string;
  emoji: string;
  isPremium: boolean;
  sounds: Array<{ id: string; volume: number }>;
}

export type TimerPreset = 15 | 30 | 45 | 60 | 120;

export interface TimerState {
  totalSeconds: number;
  remainingSeconds: number;
  isRunning: boolean;
  fadeOut: boolean;
  endTime: number | null; // epoch ms
}

export interface StreakData {
  currentStreak: number;
  lastListenDate: string; // ISO date string YYYY-MM-DD
  totalDays: number;
  sessionStartMs: number | null;
}
