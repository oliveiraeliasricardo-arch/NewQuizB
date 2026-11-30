import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.quizbiblico.app',
  appName: 'Quiz Bíblico',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
