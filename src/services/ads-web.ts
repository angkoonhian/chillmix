/**
 * ads-web.ts
 * Google AdSense integration for web.
 */

type AdsByGoogle = Array<Record<string, unknown>>;

declare global {
  interface Window {
    adsbygoogle?: AdsByGoogle;
  }
}

const PUBLISHER_ID = import.meta.env.VITE_ADSENSE_PUBLISHER_ID ?? '';
const INTERSTITIAL_SLOT = import.meta.env.VITE_ADSENSE_INTERSTITIAL_SLOT ?? '';
const BANNER_SLOT = import.meta.env.VITE_ADSENSE_BANNER_SLOT ?? '';

function isAdSenseReady(): boolean {
  return !!(PUBLISHER_ID && typeof window !== 'undefined' && Array.isArray(window.adsbygoogle));
}

function adPush(cmd: Record<string, unknown>): void {
  (window.adsbygoogle as AdsByGoogle).push(cmd);
}

export async function showWebInterstitial(): Promise<boolean> {
  if (!isAdSenseReady() || !INTERSTITIAL_SLOT) return false;
  try {
    adPush({
      google_ad_client: PUBLISHER_ID,
      enable_page_level_ads: true,
      tag_for_child_directed_treatment: 0,
      tag_for_under_age_of_consent: 0,
    });
    return true;
  } catch {
    return false;
  }
}

export function renderBannerAd(containerId: string): boolean {
  if (!isAdSenseReady() || !BANNER_SLOT) return false;
  const container = document.getElementById(containerId);
  if (!container) return false;
  try {
    container.innerHTML = '';
    const ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.dataset.adClient = PUBLISHER_ID;
    ins.dataset.adSlot = BANNER_SLOT;
    ins.dataset.adFormat = 'auto';
    ins.dataset.fullWidthResponsive = 'true';
    ins.dataset.tagForChildDirectedTreatment = '0';
    ins.dataset.tagForUnderAgeOfConsent = '0';
    container.appendChild(ins);
    adPush({});
    return true;
  } catch {
    if (container) container.innerHTML = '';
    return false;
  }
}
