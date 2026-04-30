import type { CapacitorConfig } from '@capacitor/cli';

const ADMOB_APP_ID_ANDROID =
  process.env.VITE_ADMOB_APP_ID_ANDROID ?? 'ca-app-pub-3940256099942544~3347511713';
const ADMOB_APP_ID_IOS =
  process.env.VITE_ADMOB_APP_ID_IOS ?? 'ca-app-pub-3940256099942544~1458002511';

const config: CapacitorConfig = {
  appId: 'com.coolideas.chillmix',
  appName: 'ChillMix',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    Haptics: {},
    AdMob: {
      appIdAndroid: ADMOB_APP_ID_ANDROID,
      appIdIos: ADMOB_APP_ID_IOS,
      initializeForTesting: true,
      testingDevices: [],
    },
  },
};

export default config;
