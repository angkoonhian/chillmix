import { useState, useCallback, useEffect, useRef } from 'react';
import { startTimer, clearTimer } from '../services/timer';
import type { TimerState } from '../types';

const DEFAULT_STATE: TimerState = {
  totalSeconds: 0,
  remainingSeconds: 0,
  isRunning: false,
  fadeOut: true,
  endTime: null,
};

export function useTimer(onExpired?: () => void) {
  const [timerState, setTimerState] = useState<TimerState>(DEFAULT_STATE);
  const onExpiredRef = useRef(onExpired);
  onExpiredRef.current = onExpired;

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const start = useCallback((seconds: number, fadeOut: boolean) => {
    setTimerState({
      totalSeconds: seconds,
      remainingSeconds: seconds,
      isRunning: true,
      fadeOut,
      endTime: Date.now() + seconds * 1000,
    });

    startTimer(
      seconds,
      fadeOut,
      (remaining) => {
        setTimerState((prev) => ({ ...prev, remainingSeconds: remaining }));
      },
      () => {
        setTimerState(DEFAULT_STATE);
        onExpiredRef.current?.();
      }
    );
  }, []);

  const cancel = useCallback(() => {
    clearTimer();
    setTimerState(DEFAULT_STATE);
  }, []);

  const progress =
    timerState.totalSeconds > 0
      ? 1 - timerState.remainingSeconds / timerState.totalSeconds
      : 0;

  return { timerState, start, cancel, progress };
}
