/**
 * ads.ts
 * Unified ad service for ChillMix.
 * Routes to AdMob (native) or AdSense (web) automatically.
 */

import {
  initAdMob,
  showInterstitial as nativeInterstitial,
  showRewarded as nativeRewarded,
  showBanner as nativeBanner,
  hideBanner as nativeHideBanner,
} from './ads-native';

import { showWebInterstitial, renderBannerAd } from './ads-web';

// Track last interstitial time to respect 10-minute cooldown during relaxation
let lastInterstitialMs = 0;
const INTERSTITIAL_COOLDOWN_MS = 10 * 60 * 1000;

async function isNative(): Promise<boolean> {
  try {
    const { Capacitor } = await import('@capacitor/core');
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function initAds(): Promise<void> {
  try {
    if (await isNative()) await initAdMob();
  } catch {
    // Never block the app
  }
}

/**
 * Show an interstitial. Respects a 10-minute cooldown to avoid disrupting relaxation.
 */
export async function showInterstitial(): Promise<boolean> {
  try {
    const now = Date.now();
    if (now - lastInterstitialMs < INTERSTITIAL_COOLDOWN_MS) return false;
    lastInterstitialMs = now;

    if (await isNative()) {
      await nativeInterstitial();
      return true;
    }
    return await showWebInterstitial();
  } catch {
    return false;
  }
}

/**
 * Show a rewarded ad (used for unlocking premium scenes).
 */
export async function showRewarded(): Promise<boolean> {
  try {
    if (await isNative()) return await nativeRewarded();
    return false;
  } catch {
    return false;
  }
}

/**
 * Show / render a banner ad.
 */
export async function showBanner(containerId?: string): Promise<boolean> {
  try {
    if (await isNative()) {
      await nativeBanner();
      return true;
    }
    if (containerId) return renderBannerAd(containerId);
    return false;
  } catch {
    return false;
  }
}

export async function hideBanner(): Promise<void> {
  try {
    if (await isNative()) await nativeHideBanner();
  } catch {
    // silent
  }
}

export function adsConfigured(): boolean {
  const hasAdSense = !!(import.meta.env.VITE_ADSENSE_PUBLISHER_ID);
  const hasAdMob = !!(
    import.meta.env.VITE_ADMOB_INTERSTITIAL_ID ||
    import.meta.env.VITE_ADMOB_REWARDED_ID ||
    import.meta.env.VITE_ADMOB_BANNER_ID
  );
  return hasAdSense || hasAdMob;
}
