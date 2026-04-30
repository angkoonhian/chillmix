/**
 * audio-mixer.ts
 * Howler.js-based audio engine for ChillMix.
 *
 * Each sound is a seamlessly looping Howl instance.
 * Volume changes use Howler's built-in fade for click-free transitions.
 */

import { Howl, Howler } from 'howler';
import { SOUNDS } from '../constants/sounds';

// ─── Internal state ───────────────────────────────────────────────────────────

const howls = new Map<string, Howl>();
const soundIds = new Map<string, number>(); // Howl sprite/play IDs
let masterVolume = 1.0; // 0.0 – 1.0

// ─── Initialisation ───────────────────────────────────────────────────────────

/**
 * Pre-load all Howl instances (no-op if already loaded).
 * Call once at app startup.
 */
export function initAudioMixer(): void {
  for (const sound of SOUNDS) {
    if (!howls.has(sound.id)) {
      const howl = new Howl({
        src: [sound.file],
        loop: true,
        volume: 0,
        html5: true, // streams instead of decoding all at once — important for long loops
        preload: false, // lazy-load on first play
      });
      howls.set(sound.id, howl);
    }
  }
}

// ─── Playback control ─────────────────────────────────────────────────────────

/**
 * Start playing a sound at the given volume (0–100).
 * If already playing, just updates the volume.
 */
export function playSound(id: string, volume: number): void {
  const howl = howls.get(id);
  if (!howl) return;

  const targetVol = clamp(volume / 100, 0, 1) * masterVolume;

  if (!howl.playing()) {
    howl.volume(0);
    const sid = howl.play();
    soundIds.set(id, sid);
    howl.fade(0, targetVol, 400);
  } else {
    howl.fade(howl.volume(), targetVol, 200);
  }
}

/**
 * Stop a sound with a short fade-out.
 */
export function stopSound(id: string): void {
  const howl = howls.get(id);
  if (!howl || !howl.playing()) return;

  howl.fade(howl.volume(), 0, 300);
  setTimeout(() => {
    if (!howl.playing()) return; // already stopped by another call
    howl.stop();
    soundIds.delete(id);
  }, 350);
}

/**
 * Update the volume of an actively playing sound (0–100).
 * Uses a very short fade to avoid clicking artifacts.
 */
export function setSoundVolume(id: string, volume: number): void {
  const howl = howls.get(id);
  if (!howl || !howl.playing()) return;

  const targetVol = clamp(volume / 100, 0, 1) * masterVolume;
  howl.fade(howl.volume(), targetVol, 150);
}

/**
 * Set the global master volume (0–100).
 * Adjusts all currently playing sounds proportionally.
 */
export function setMasterVolume(volume: number): void {
  masterVolume = clamp(volume / 100, 0, 1);
  Howler.volume(masterVolume);
}

export function getMasterVolume(): number {
  return Math.round(masterVolume * 100);
}

/**
 * Fade all active sounds to silence over `durationMs` ms,
 * then stop them all. Used by the sleep timer.
 */
export function fadeAllOut(durationMs: number): Promise<void> {
  return new Promise((resolve) => {
    for (const [, howl] of howls) {
      if (howl.playing()) {
        howl.fade(howl.volume(), 0, durationMs);
      }
    }
    setTimeout(() => {
      for (const [, howl] of howls) {
        howl.stop();
      }
      soundIds.clear();
      resolve();
    }, durationMs + 100);
  });
}

/**
 * Stop all sounds immediately (no fade).
 */
export function stopAll(): void {
  for (const [, howl] of howls) {
    howl.stop();
  }
  soundIds.clear();
}

/**
 * Returns true if any sound is currently playing.
 */
export function isAnyPlaying(): boolean {
  for (const [, howl] of howls) {
    if (howl.playing()) return true;
  }
  return false;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}
