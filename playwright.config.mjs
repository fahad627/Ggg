import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: ['ui-four.spec.mjs', 'ui-v3.spec.mjs', 'ui-updates.spec.mjs'],
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  maxFailures: process.env.CI ? 5 : undefined,
  // Serial CI prevents Chromium software rendering competing with WebKit for CPU.
  workers: process.env.CI ? 1 : undefined,
  // Five-round 3D flows take longer on software-rendered CI runners.
  timeout: process.env.CI ? 120_000 : 45_000,
  expect: { timeout: 10_000 },
  outputDir: 'test-results/ui',
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:3100',
    locale: 'en-US',
    colorScheme: 'dark',
    reducedMotion: 'reduce',
    viewport: { width: 390, height: 844 },
    serviceWorkers: 'block',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        launchOptions: {
          ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}),
          args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
        },
      },
    },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: [{
    command: 'node scripts/serve-web.mjs --port 3100',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  }, {
    command: 'node server/rooms.mjs',
    url: 'http://127.0.0.1:8787/health',
    env: { PORT: '8787', ALLOWED_ORIGINS: 'http://127.0.0.1:3100' },
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  }],
});
