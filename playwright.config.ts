import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3198';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  timeout: 60000,
  workers: 1,
  use: {
    baseURL, viewport: { width: 1366, height: 820 },
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH || undefined,
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    }
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3198',
    url: baseURL, reuseExistingServer: false, timeout: 90000
  }
});
