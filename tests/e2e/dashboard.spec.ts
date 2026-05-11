import { test, expect } from '@playwright/test'
import {
  takePercySnapshot,
  takeResponsiveSnapshots,
  waitForStableRender,
  setViewport,
} from '../utils/percy-helpers'
import { loginViaLocalStorage } from '../utils/auth-helpers'

/**
 * Dashboard Visual Regression Tests
 *
 * Tests the main dashboard in various states and viewports.
 *
 * KEY VISUAL REGRESSION CONCEPTS DEMONSTRATED HERE:
 *
 * 1. BASELINE GENERATION
 *    First time this test runs against Percy, all snapshots become "baselines"
 *    Subsequent runs are compared pixel-by-pixel against these baselines
 *
 * 2. SCREENSHOT DIFFING
 *    Percy uses a pixel diff algorithm that:
 *    - Ignores anti-aliasing differences
 *    - Highlights changed regions with red/green overlays
 *    - Shows side-by-side before/after comparison
 *
 * 3. DETERMINISTIC RENDERING
 *    We ensure deterministic snapshots by:
 *    - Disabling CSS animations (prevents frame-timing diffs)
 *    - Waiting for network idle (ensures data is loaded)
 *    - Hiding dynamic content like timestamps
 *    - Using fixed viewport sizes
 */

test.describe('Dashboard - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    // Use localStorage auth to skip login flow
    await loginViaLocalStorage(page)
    await waitForStableRender(page)
  })

  test('dashboard - full page desktop', async ({ page }) => {
    await expect(page.locator('[data-testid="dashboard"]')).toBeVisible()
    await takePercySnapshot(page, 'Dashboard - Desktop Full Page')
  })

  test('dashboard - dark mode', async ({ page }) => {
    // Toggle dark mode
    await page.click('[data-testid="theme-toggle"]')
    await waitForStableRender(page)

    await takePercySnapshot(page, 'Dashboard - Dark Mode')
  })

  test('dashboard - light mode', async ({ page }) => {
    // Ensure light mode is active
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'light')
      localStorage.setItem('theme', 'light')
    })
    await waitForStableRender(page)

    await takePercySnapshot(page, 'Dashboard - Light Mode')
  })

  test('dashboard - mobile viewport', async ({ page }) => {
    await setViewport(page, 'mobile')
    await takePercySnapshot(page, 'Dashboard - Mobile (375px)')
  })

  test('dashboard - tablet viewport', async ({ page }) => {
    await setViewport(page, 'tablet')
    await takePercySnapshot(page, 'Dashboard - Tablet (768px)')
  })

  test('dashboard - responsive all viewports', async ({ page }) => {
    // Capture all breakpoints for comprehensive responsive regression testing
    await takeResponsiveSnapshots(page, 'Dashboard')
  })

  test('dashboard - stats cards visible', async ({ page }) => {
    // Verify specific components are visible before snapshotting
    await expect(page.locator('[data-testid="stats-grid"]')).toBeVisible()
    await expect(page.locator('[data-testid="stat-card"]').first()).toBeVisible()

    await takePercySnapshot(page, 'Dashboard - Stats Cards')
  })

  test('dashboard - data table', async ({ page }) => {
    // Scroll to data table section
    await page.locator('[data-testid="data-table"]').scrollIntoViewIfNeeded()
    await waitForStableRender(page)

    await takePercySnapshot(page, 'Dashboard - Data Table')
  })

  test('dashboard - sidebar navigation', async ({ page }) => {
    await expect(page.locator('[data-testid="sidebar"]')).toBeVisible()
    await takePercySnapshot(page, 'Dashboard - Sidebar Navigation')
  })
})
