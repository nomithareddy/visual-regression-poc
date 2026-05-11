import { test as base } from '@playwright/test'
import { loginViaLocalStorage } from '../utils/auth-helpers'
import { disableAnimations, waitForStableRender } from '../utils/percy-helpers'

/**
 * Custom Playwright fixtures for visual regression testing
 *
 * Fixtures provide reusable setup/teardown logic that can be composed
 * across test suites. This is cleaner than copy-pasting beforeEach blocks.
 */

type VisualTestFixtures = {
  /** Page with auth set up and animations disabled */
  authenticatedPage: ReturnType<typeof base.extend>
  /** Helper to toggle dark mode */
  toggleTheme: (theme: 'light' | 'dark') => Promise<void>
}

/**
 * Extended test with visual regression fixtures
 *
 * Usage:
 * import { test } from '../fixtures/visual-test'
 * test('dashboard looks correct', async ({ page, toggleTheme }) => { ... })
 */
export const test = base.extend<VisualTestFixtures>({
  // Automatically disable animations for all tests using this fixture
  page: async ({ page }, use) => {
    // Navigate to page first to enable script injection
    page.on('domcontentloaded', async () => {
      await disableAnimations(page).catch(() => {
        // Ignore errors during page load - animations will be disabled by Percy CSS
      })
    })
    await use(page)
  },

  // Fixture: authenticated page setup
  authenticatedPage: async ({ page }, use) => {
    await loginViaLocalStorage(page)
    await disableAnimations(page)
    await waitForStableRender(page)
    await use(page)
  },

  // Fixture: theme toggle helper
  toggleTheme: async ({ page }, use) => {
    const toggle = async (theme: 'light' | 'dark') => {
      await page.evaluate((t) => {
        document.documentElement.setAttribute('data-theme', t)
        localStorage.setItem('theme', t)
      }, theme)
      await page.waitForTimeout(50) // Allow theme transition to apply
    }
    await use(toggle as unknown as ReturnType<typeof base.extend>)
  },
})

export { expect } from '@playwright/test'
