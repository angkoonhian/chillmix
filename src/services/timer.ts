/**
 * timer.ts
 * Sleep timer logic. Uses Date.now() comparison instead of pure setTimeout
 * so it survives screen-off / tab backgrounding.
 */

import { fadeAllOut, stopAll } from './audio-mixer';

type TimerCallback = (remaining: number) => void;
type DoneCallback = () => void;

let intervalId: ReturnType<typeof setInterval> | null = null;
let endTime: number | null = null;
let onTickCb: TimerCallback | null = null;
let onDoneCb: DoneCallback | null = null;
let fadeOutMs = 30_000;

export function startTimer(
  seconds: number,
  fadeOut: boolean,
  onTick: TimerCallback,
  onDone: DoneCallback
): void {
  clearTimer();
  endTime = Date.now() + seconds * 1000;
  fadeOutMs = fadeOut ? 30_000 : 0;
  onTickCb = onTick;
  onDoneCb = onDone;

  intervalId = setInterval(tick, 1000);
  tick(); // immediate first tick
}

export function clearTimer(): void {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
  endTime = null;
  onTickCb = null;
  onDoneCb = null;
}

function tick(): void {
  if (endTime === null) return;

  const remaining = Math.max(0, Math.round((endTime - Date.now()) / 1000));
  onTickCb?.(remaining);

  if (remaining <= 0) {
    clearTimer();
    if (fadeOutMs > 0) {
      fadeAllOut(fadeOutMs).then(() => onDoneCb?.());
    } else {
      stopAll();
      onDoneCb?.();
    }
  }
}

export function getEndTime(): number | null {
  return endTime;
}
