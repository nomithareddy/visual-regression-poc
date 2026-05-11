import { defineConfig, devices } from '@playwright/test'

/**
 * Playwright Configuration for Visual Regression Testing
 *
 * This config defines:
 * - Multiple browser projects (mobile, tablet, desktop)
 * - Stable test settings to ensure deterministic snapshots
 * - Percy-compatible screenshot behavior
 *
 * Percy Integration Notes:
 * - Percy intercepts Playwright screenshots and uploads to Percy cloud
 * - Visual diffs are detected by pixel comparison against stored baselines
 * - CI/CD pipeline fails if Percy detects unapproved visual changes
 *
 * Run all tests:     npx playwright test
 * Run with Percy:    npx percy exec -- playwright test
 * Run mobile only:   npx percy exec -- playwright test --project=mobile
 */

const BASE_URL = process.env.BASE_URL || 'http://localhost:4173'

export default defineConfig({
  // Test directory
  testDir: './tests/e2e',

  // Run tests in files in parallel
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry on CI only
  retries: process.env.CI ? 2 : 0,

  // Opt out of parallel tests on CI for deterministic Percy snapshots
  workers: process.env.CI ? 1 : undefined,

  // Reporter configuration
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
    ...(process.env.CI ? [['github'] as ['github']] : []),
  ],

  // Shared settings for all tests
  use: {
    // Base URL for all page.goto() calls
    baseURL: BASE_URL,

    // Collect trace on first retry - helps debug CI failures
    trace: 'on-first-retry',

    // Screenshot on failure
    screenshot: 'only-on-failure',

    // Video on first retry
    video: 'on-first-retry',

    // CRITICAL for visual regression: disable animations
    // Animations cause flaky snapshots because frames are non-deterministic
    // Percy recommends always disabling CSS animations before snapshotting
    launchOptions: {
      args: ['--disable-web-animations'],
    },

    // Wait for network to be idle before taking snapshots
    // This ensures all assets are loaded and the page is fully rendered
    actionTimeout: 30_000,
    navigationTimeout: 30_000,
  },

  // Projects = different browser/viewport combinations
  // Each project generates separate Percy snapshots tagged by name
  projects: [
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 800 },
        // Disable animations at browser level for stable snapshots
        contextOptions: {
          reducedMotion: 'reduce',
        },
      },
    },
    {
      name: 'desktop-wide',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        contextOptions: {
          reducedMotion: 'reduce',
        },
      },
    },
    {
      name: 'tablet',
      use: {
        ...devices['iPad (gen 7)'],
        viewport: { width: 768, height: 1024 },
        contextOptions: {
          reducedMotion: 'reduce',
        },
      },
    },
    {
      name: 'mobile',
      use: {
        ...devices['iPhone 13'],
        viewport: { width: 375, height: 812 },
        contextOptions: {
          reducedMotion: 'reduce',
        },
      },
    },
    {
      name: 'mobile-large',
      use: {
        ...devices['Pixel 5'],
        viewport: { width: 393, height: 851 },
        contextOptions: {
          reducedMotion: 'reduce',
        },
      },
    },
  ],

  // Web server - starts the production build before running tests
  webServer: {
    command: 'npm run preview',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
})
