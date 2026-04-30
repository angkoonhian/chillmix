import { useState, useEffect, useCallback } from 'react';
import type { StreakData } from '../types';

const STORAGE_KEY = 'chillmix_streak';
const MIN_SESSION_MS = 5 * 60 * 1000; // 5 minutes = 1 day streak

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadStreak(): StreakData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as StreakData;
  } catch {
    // ignore
  }
  return { currentStreak: 0, lastListenDate: '', totalDays: 0, sessionStartMs: null };
}

function saveStreak(data: StreakData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function useStreak() {
  const [streak, setStreak] = useState<StreakData>(loadStreak);

  // Start session timer when sounds are playing
  const markSessionStart = useCallback(() => {
    setStreak((prev) => {
      if (prev.sessionStartMs !== null) return prev; // already started
      const next = { ...prev, sessionStartMs: Date.now() };
      saveStreak(next);
      return next;
    });
  }, []);

  const markSessionEnd = useCallback(() => {
    setStreak((prev) => {
      if (prev.sessionStartMs === null) return prev;
      const elapsed = Date.now() - prev.sessionStartMs;
      const todayStr = today();

      let next = { ...prev, sessionStartMs: null };

      if (elapsed >= MIN_SESSION_MS && prev.lastListenDate !== todayStr) {
        // Determine if streak continues or resets
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().slice(0, 10);

        const isConsecutive = prev.lastListenDate === yesterdayStr;
        next = {
          ...next,
          currentStreak: isConsecutive ? prev.currentStreak + 1 : 1,
          lastListenDate: todayStr,
          totalDays: prev.totalDays + 1,
        };
      }

      saveStreak(next);
      return next;
    });
  }, []);

  return { streak, markSessionStart, markSessionEnd };
}
