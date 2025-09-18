// client/playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests', // Directory where signup.spec.ts is located
  fullyParallel: true, // Run tests in parallel
  retries: 1, // Retry failed tests once
  workers: 3, // Number of parallel workers
  reporter: 'html', // Generate HTML report
  use: {
    baseURL: 'http://localhost:5173', // Base URL for the frontend
    trace: 'on-first-retry', // Collect trace on first retry
    screenshot: 'only-on-failure', // Take screenshots on test failure
    video: 'retain-on-failure', // Record video on failure
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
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
  webServer: {
    command: 'npm run dev', // Command to start your React app
    url: 'http://localhost:5173', // URL to wait for
    reuseExistingServer: !process.env.CI, // Reuse server in local dev
  },
});