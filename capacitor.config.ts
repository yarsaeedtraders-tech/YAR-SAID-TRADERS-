import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yarsaeedtraders.app',
  appName: 'YAR SAID TRADERS',
  webDir: 'www',
  server: {
    url: 'https://yarsaeedtraders-tech.github.io/YAR-SAID-TRADERS-/',
    cleartext: false,
    allowNavigation: ['yarsaeedtraders-tech.github.io']
  }
};

export default config;
