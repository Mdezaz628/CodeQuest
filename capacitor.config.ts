import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.codequest.app',
  appName: 'CodeQuest',
  webDir: 'dist',
  backgroundColor: '#FAFAF8',
  server: {
    androidScheme: 'https',
  },
};

export default config;
