import { test, expect } from '@playwright/test'
import {
  takePercySnapshot,
  takeResponsiveSnapshots,
  waitForStableRender,
} from '../utils/percy-helpers'

/**
 * Login Page Visual Regression Tests
 *
 * These tests capture Percy snapshots of the login page in different states:
 * - Default empty state
 * - Filled form state
 * - Error state
 * - Dark mode
 * - All responsive viewports
 *
 * HOW PERCY CI/CD INTEGRATION WORKS:
 * 1. GitHub Actions runs: percy exec -- playwright test
 * 2. Percy CLI intercepts snapshot calls and uploads to BrowserStack Percy
 * 3. Percy renders snapshots in their cloud and diffs against baseline
 * 4. Percy posts build status to GitHub PR
 * 5. Build fails if there are unreviewed visual diffs
 */

test.describe('Login Page - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
    await waitForStableRender(page)
  })

  test('login page - default state', async ({ page }) => {
    // Verify page loaded correctly
    await expect(page.locator('[data-testid="login-form"]')).toBeVisible()

    // Take Percy snapshot
    // This name becomes the snapshot identifier in Percy UI
    // Format: "Test Suite Name | Snapshot Name"
    await takePercySnapshot(page, 'Login - Default Empty State')
  })

  test('login page - form filled state', async ({ page }) => {
    await page.fill('[data-testid="email-input"]', 'demo@example.com')
    await page.fill('[data-testid="password-input"]', 'Demo@1234')

    await takePercySnapshot(page, 'Login - Form Filled')
  })

  test('login page - error state', async ({ page }) => {
    // Trigger validation error by submitting empty form
    await page.fill('[data-testid="email-input"]', 'invalid-email')
    await page.fill('[data-testid="password-input"]', 'wrong')
    await page.click('[data-testid="login-button"]')

    // Wait for error state to render
    await page.waitForSelector('[data-testid="error-message"]', { state: 'visible' })
    await waitForStableRender(page)

    await takePercySnapshot(page, 'Login - Error State')
  })

  test('login page - dark mode', async ({ page }) => {
    // Enable dark mode
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark')
    })
    await waitForStableRender(page)

    await takePercySnapshot(page, 'Login - Dark Mode')
  })

  test('login page - responsive viewports', async ({ page }) => {
    // Test at all standard breakpoints in one test
    // Each snapshot is tagged with viewport name for easy comparison in Percy UI
    await takeResponsiveSnapshots(page, 'Login')
  })
})
