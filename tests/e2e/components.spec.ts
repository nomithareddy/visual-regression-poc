import { test, expect } from '@playwright/test'
import {
  takePercySnapshot,
  waitForStableRender,
  setViewport,
} from '../utils/percy-helpers'
import { loginViaLocalStorage } from '../utils/auth-helpers'

/**
 * Modal & Component Visual Regression Tests
 *
 * Tests modals, dialogs, and UI components in isolation.
 *
 * WHY TEST COMPONENTS IN ISOLATION?
 * - Faster feedback loop - component changes are caught immediately
 * - Easier to pinpoint what changed when a diff is detected
 * - Reduces false positives from unrelated page changes
 *
 * MODAL TESTING STRATEGY:
 * Modals present a challenge because they overlay the page.
 * We snapshot the full page to capture modal + backdrop + page behind it.
 * This ensures we catch overlay color, backdrop blur, and positioning regressions.
 */

test.describe('Modal & Components - Visual Regression', () => {
  test.beforeEach(async ({ page }) => {
    await loginViaLocalStorage(page)
    await waitForStableRender(page)
  })

  test('modal - open state', async ({ page }) => {
    // Open the modal
    const openModalBtn = page.locator('[data-testid="open-modal-btn"]').first()
    await expect(openModalBtn).toBeVisible()
    await openModalBtn.click()

    // Wait for modal animation to complete (disabled via Percy CSS, but wait for DOM)
    await page.waitForSelector('[data-testid="modal"]', { state: 'visible' })
    await waitForStableRender(page)

    // Snapshot includes modal + backdrop
    await takePercySnapshot(page, 'Modal - Open State')
  })

  test('modal - dark mode', async ({ page }) => {
    // Enable dark mode first
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark')
    })

    // Open modal
    await page.locator('[data-testid="open-modal-btn"]').first().click()
    await page.waitForSelector('[data-testid="modal"]', { state: 'visible' })
    await waitForStableRender(page)

    await takePercySnapshot(page, 'Modal - Dark Mode')
  })

  test('modal - mobile viewport', async ({ page }) => {
    await setViewport(page, 'mobile')

    await page.locator('[data-testid="open-modal-btn"]').first().click()
    await page.waitForSelector('[data-testid="modal"]', { state: 'visible' })
    await waitForStableRender(page)

    await takePercySnapshot(page, 'Modal - Mobile View')
  })

  test('user profile card', async ({ page }) => {
    await expect(page.locator('[data-testid="profile-card"]')).toBeVisible()
    await takePercySnapshot(page, 'Profile Card - Default')
  })

  test('navbar - desktop', async ({ page }) => {
    await expect(page.locator('[data-testid="navbar"]')).toBeVisible()
    await takePercySnapshot(page, 'Navbar - Desktop')
  })

  test('navbar - mobile (hamburger)', async ({ page }) => {
    await setViewport(page, 'mobile')

    // On mobile, hamburger menu should be visible
    const hamburger = page.locator('[data-testid="mobile-menu-btn"]')
    if (await hamburger.isVisible()) {
      await hamburger.click()
      await waitForStableRender(page)
      await takePercySnapshot(page, 'Navbar - Mobile Menu Open')
    } else {
      await takePercySnapshot(page, 'Navbar - Mobile Collapsed')
    }
  })

  test('theme toggle - light to dark transition', async ({ page }) => {
    // Capture light state
    await takePercySnapshot(page, 'Theme Toggle - Light State')

    // Toggle to dark
    await page.click('[data-testid="theme-toggle"]')
    await waitForStableRender(page)

    // Capture dark state
    await takePercySnapshot(page, 'Theme Toggle - Dark State')
  })

  test('data table - populated', async ({ page }) => {
    const table = page.locator('[data-testid="data-table"]')
    await table.scrollIntoViewIfNeeded()
    await waitForStableRender(page)

    await takePercySnapshot(page, 'Data Table - With Data')
  })

  test('stats grid - all cards', async ({ page }) => {
    const statsGrid = page.locator('[data-testid="stats-grid"]')
    await expect(statsGrid).toBeVisible()

    await takePercySnapshot(page, 'Stats Grid - Full')
  })
})
