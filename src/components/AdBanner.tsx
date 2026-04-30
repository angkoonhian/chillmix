import { useEffect, useRef } from 'react';
import { showBanner, adsConfigured } from '../services/ads';

const BANNER_CONTAINER_ID = 'chillmix-banner-ad';

export function AdBanner() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    showBanner(BANNER_CONTAINER_ID);
  }, []);

  // Always render the container — it's either filled by AdSense or shows the placeholder
  return (
    <div className="ad-banner-wrap">
      <div id={BANNER_CONTAINER_ID} className="ad-banner-container">
        {!adsConfigured() && (
          <div className="ad-banner-placeholder">
            <span>Ad Placeholder — configure AdSense/AdMob in .env</span>
          </div>
        )}
      </div>
    </div>
  );
}
