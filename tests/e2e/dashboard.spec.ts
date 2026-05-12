import { test, expect } from '@playwright/test'
import {
  takePercySnapshot,
  waitForStableRender,
  VIEWPORTS,
} from '../utils/percy-helpers'
import { loginViaUI } from '../utils/auth-helpers'

test.describe('Dashboard - Visual Regression', () => {
  test('dashboard - after successful login', async ({ page }) => {
    // Actually test the login functionality
    await loginViaUI(page)
    await waitForStableRender(page)

    // Verify we're on dashboard
    await expect(page).toHaveURL(/dashboard/)
    await expect(page.locator('[data-testid="dashboard"]')).toBeVisible()
    await takePercySnapshot(page, '1. Dashboard - After Login')
  })

  test('dashboard - light mode', async ({ page }) => {
    await loginViaUI(page)

    // Set light mode
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'light')
      localStorage.setItem('theme', 'light')
    })
    await page.reload()
    await waitForStableRender(page)

    await expect(page.locator('[data-testid="dashboard"]')).toBeVisible()
    await takePercySnapshot(page, '2. Dashboard - Light Mode')
  })

  test('dashboard - dark mode', async ({ page }) => {
    await loginViaUI(page)

    // Set dark mode
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark')
      localStorage.setItem('theme', 'dark')
    })
    await page.reload()
    await waitForStableRender(page)

    await expect(page.locator('[data-testid="dashboard"]')).toBeVisible()
    await takePercySnapshot(page, '3. Dashboard - Dark Mode')
  })

  test('dashboard - mobile viewport', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile)
    await loginViaUI(page)
    await waitForStableRender(page)

    await expect(page.locator('[data-testid="dashboard"]')).toBeVisible()
    await takePercySnapshot(page, '4. Dashboard - Mobile')
  })
})
