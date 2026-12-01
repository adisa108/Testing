import { defineConfig, devices } from '@playwright/test';
const remote = process.env.BASE_URL;
export default defineConfig({
  testDir: './tests', fullyParallel: true,
  forbidOnly: !!process.env.CI,
  failOnFlakyTests: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  globalTimeout: process.env.CI ? 600_000 : undefined,
  expect: { timeout: 5_000 },
  reporter: [['list'], ['html', { open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }]],
  use: { baseURL: remote || 'http://127.0.0.1:4173/',
    trace: 'retain-on-failure', screenshot: 'only-on-failure', video: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ],
  webServer: remote ? undefined : {
    command: 'npm start', url: 'http://127.0.0.1:4173/api/health',
    reuseExistingServer: !process.env.CI, timeout: 30_000
  }
});
