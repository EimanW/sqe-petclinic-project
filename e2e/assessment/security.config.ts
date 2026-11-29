import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'security.spec.ts',
  workers: 1,
  retries: 0,
  timeout: 90_000,
  reporter: [['list'], ['json'], ['html', { open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://127.0.0.1:4200',
    trace: 'off',
    screenshot: 'off',
    video: 'off',
  },
});
