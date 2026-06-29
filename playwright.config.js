const { defineConfig, devices } = require('@playwright/test');
const { BASE_URL, API_BASE_URL, TEST_USER } = require('./utils/env.config');
const { getDatabaseEnvironmentInfo } = require('./utils/allure.helper');

module.exports = defineConfig({
  testDir: './tests',
  globalSetup: require.resolve('./global-setup'),
  timeout: 60 * 1000,
  expect: {
    timeout: 10_000,
  },

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['allure-playwright', {
      resultsDir: 'allure-results',
      detail: true,
      suiteTitle: true,
      environmentInfo: {
        framework: 'Playwright',
        project: 'EventHub Test Framework',
        browser: 'Chromium',
        base_url: BASE_URL,
        api_url: API_BASE_URL,
        test_user: TEST_USER.email,
        run_environment: process.env.CI ? 'CI (GitHub Actions)' : 'Local',
        node_version: process.version,
        os: process.platform,
        ...getDatabaseEnvironmentInfo(),
      },
    }],
  ],

  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },

  projects: [
    {
      name: 'chromium',
      testIgnore: /.*\.api\.spec\.js/,
      use: {
        ...devices['Desktop Chrome'],
        screenshot: 'on',
      },
    },
    {
      name: 'api',
      testMatch: /.*\.api\.spec\.js/,
      use: {
        baseURL: API_BASE_URL,
      },
    },
  ],
});
