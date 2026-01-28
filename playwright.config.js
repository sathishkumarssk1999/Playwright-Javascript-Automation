// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  workers: 3,
  fullyParallel: true,
  testDir: './tests',
  timeout: 200000,
  expect: {
    timeout: 200000
  },
  reporter: [
    // ['html', { outputFolder: 'playwright-html-report', open: 'never' }],
    ['allure-playwright']
  ],
  use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: 
      { ...devices['Desktop Chrome'],
      "screenshot": "on",
      "video":"on",
      "trace":"on"
    }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
