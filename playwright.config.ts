import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

/**
 * Playwright configuration for the "the-internet" smoke suite.
 * Environment: Test. Browsers: Chrome (Chromium), Firefox, Safari (WebKit).
 * Credentials and base URL are read from environment variables (.env).
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: process.env.BASE_URL ?? 'https://the-internet.herokuapp.com',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    // Chrome — bundled Chromium. To use the real installed Google Chrome
    // instead, add `channel: 'chrome'` to the `use` block below.
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Firefox — native.
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    // Safari — WebKit is the engine behind Safari (Playwright cannot drive
    // the Safari app itself; WebKit is the supported cross-platform equivalent).
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
