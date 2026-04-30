/**
 * ads-native.ts
 * AdMob integration for iOS and Android via @capacitor-community/admob.
 */

const INTERSTITIAL_ID = import.meta.env.VITE_ADMOB_INTERSTITIAL_ID ?? '';
const REWARDED_ID = import.meta.env.VITE_ADMOB_REWARDED_ID ?? '';
const BANNER_ID = import.meta.env.VITE_ADMOB_BANNER_ID ?? '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function getAdMob(): Promise<any | null> {
  try {
    const mod = await import('@capacitor-community/admob');
    return mod.AdMob ?? null;
  } catch {
    return null;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function getAdMobEnums(): Promise<any | null> {
  try {
    return await import('@capacitor-community/admob');
  } catch {
    return null;
  }
}

export async function initAdMob(): Promise<void> {
  try {
    const { Capacitor } = await import('@capacitor/core');
    if (!Capacitor.isNativePlatform()) return;
    const AdMob = await getAdMob();
    if (!AdMob) return;
    await AdMob.initialize({
      requestTrackingAuthorization: true,
      initializeForTesting: import.meta.env.DEV,
      tagForChildDirectedTreatment: false,
      tagForUnderAgeOfConsent: false,
    });
  } catch {
    // silent
  }
}

export async function showInterstitial(): Promise<void> {
  try {
    const { Capacitor } = await import('@capacitor/core');
    if (!Capacitor.isNativePlatform()) return;
    if (!INTERSTITIAL_ID) return;
    const AdMob = await getAdMob();
    if (!AdMob) return;
    await AdMob.prepareInterstitial({ adId: INTERSTITIAL_ID });
    await AdMob.showInterstitial();
  } catch {
    // silent
  }
}

export async function showRewarded(): Promise<boolean> {
  try {
    const { Capacitor } = await import('@capacitor/core');
    if (!Capacitor.isNativePlatform()) return false;
    if (!REWARDED_ID) return false;
    const AdMob = await getAdMob();
    if (!AdMob) return false;
    await AdMob.prepareRewardVideoAd({ adId: REWARDED_ID });
    return new Promise<boolean>((resolve) => {
      AdMob.addListener('onRewarded', () => resolve(true));
      AdMob.showRewardVideoAd().catch(() => resolve(false));
      AdMob.addListener('onRewardedVideoAdClosed', () => resolve(false));
    });
  } catch {
    return false;
  }
}

export async function showBanner(): Promise<void> {
  try {
    const { Capacitor } = await import('@capacitor/core');
    if (!Capacitor.isNativePlatform()) return;
    if (!BANNER_ID) return;
    const AdMob = await getAdMob();
    if (!AdMob) return;
    const enums = await getAdMobEnums();
    if (!enums) return;
    const { BannerAdSize, BannerAdPosition } = enums;
    await AdMob.showBanner({
      adId: BANNER_ID,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: import.meta.env.DEV,
    });
  } catch {
    // silent
  }
}

export async function hideBanner(): Promise<void> {
  try {
    const { Capacitor } = await import('@capacitor/core');
    if (!Capacitor.isNativePlatform()) return;
    const AdMob = await getAdMob();
    if (!AdMob) return;
    await AdMob.hideBanner();
  } catch {
    // silent
  }
}
