import { test, expect } from '@playwright/test'
import {
  takePercySnapshot,
  waitForStableRender,
  VIEWPORTS,
} from '../utils/percy-helpers'
import { loginViaLocalStorage } from '../utils/auth-helpers'

/**
 * Responsive Visual Regression Tests
 *
 * Systematically tests all key pages at all breakpoints.
 *
 * RESPONSIVE TESTING STRATEGY:
 * Rather than hardcoding a single viewport, we test at 4 breakpoints:
 * - Mobile:  375px (iPhone SE - smallest common phone)
 * - Tablet:  768px (iPad - common tablet breakpoint)
 * - Desktop: 1280px (standard laptop)
 * - Wide:    1920px (full HD desktop)
 *
 * This catches:
 * - Layout breakage at specific widths
 * - Text overflow and truncation issues
 * - Image scaling problems
 * - Navigation menu collapse behavior
 * - Grid reflow issues
 *
 * Percy groups these by name prefix so you can compare viewports side-by-side
 */

const PAGES = [
  { name: 'Home', path: '/login', requiresAuth: false },
  { name: 'Dashboard', path: '/dashboard', requiresAuth: true },
  { name: 'Profile', path: '/profile', requiresAuth: true },
]

// Generate tests for each page × viewport combination
for (const pageConfig of PAGES) {
  test.describe(`Responsive - ${pageConfig.name}`, () => {
    test.beforeEach(async ({ page }) => {
      if (pageConfig.requiresAuth) {
        await loginViaLocalStorage(page)
      } else {
        await page.goto(pageConfig.path)
        await waitForStableRender(page)
      }
    })

    for (const [presetName, viewport] of Object.entries(VIEWPORTS)) {
      test(`${pageConfig.name} at ${presetName} (${viewport.width}px)`, async ({ page }) => {
        // Set viewport size
        await page.setViewportSize(viewport)

        // Navigate if not already on the right page
        if (pageConfig.requiresAuth) {
          await page.goto(pageConfig.path)
        } else {
          await page.goto(pageConfig.path)
        }

        await waitForStableRender(page)

        // Take snapshot - name includes page + viewport for easy filtering in Percy UI
        await takePercySnapshot(
          page,
          `${pageConfig.name} - ${presetName.charAt(0).toUpperCase() + presetName.slice(1)} (${viewport.width}px)`
        )
      })
    }
  })
}

/**
 * Standalone responsive comparison tests
 * These focus on specific layout behaviors at breakpoints
 */
test.describe('Layout Breakpoints', () => {
  test.beforeEach(async ({ page }) => {
    await loginViaLocalStorage(page)
  })

  test('sidebar collapses on mobile', async ({ page }) => {
    // Desktop: sidebar visible
    await page.setViewportSize(VIEWPORTS.desktop)
    await page.goto('/dashboard')
    await waitForStableRender(page)

    const sidebarDesktop = page.locator('[data-testid="sidebar"]')
    await expect(sidebarDesktop).toBeVisible()
    await takePercySnapshot(page, 'Sidebar - Desktop Expanded')

    // Mobile: sidebar should be hidden/collapsed
    await page.setViewportSize(VIEWPORTS.mobile)
    await page.reload()
    await waitForStableRender(page)

    await takePercySnapshot(page, 'Sidebar - Mobile Collapsed')
  })

  test('stats grid reflows at mobile', async ({ page }) => {
    // 4-column grid on desktop
    await page.setViewportSize(VIEWPORTS.desktop)
    await page.goto('/dashboard')
    await waitForStableRender(page)
    await takePercySnapshot(page, 'Stats Grid - Desktop 4-col')

    // 2-column grid on tablet
    await page.setViewportSize(VIEWPORTS.tablet)
    await page.reload()
    await waitForStableRender(page)
    await takePercySnapshot(page, 'Stats Grid - Tablet 2-col')

    // 1-column on mobile
    await page.setViewportSize(VIEWPORTS.mobile)
    await page.reload()
    await waitForStableRender(page)
    await takePercySnapshot(page, 'Stats Grid - Mobile 1-col')
  })

  test('data table horizontal scroll on mobile', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile)
    await page.goto('/dashboard')
    await waitForStableRender(page)

    const table = page.locator('[data-testid="data-table"]')
    if (await table.isVisible()) {
      await table.scrollIntoViewIfNeeded()
      await waitForStableRender(page)
      await takePercySnapshot(page, 'Data Table - Mobile Scroll')
    }
  })
})
