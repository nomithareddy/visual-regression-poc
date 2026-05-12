import { test, expect } from '@playwright/test'
import {
  takePercySnapshot,
  waitForStableRender,
} from '../utils/percy-helpers'
import { TEST_CREDENTIALS } from '../utils/auth-helpers'

test.describe('Login Page - Visual Regression', () => {
  test('login page - empty form', async ({ page }) => {
    await page.goto('/login')
    await waitForStableRender(page)
    await takePercySnapshot(page, '5. Login - Empty Form')
  })

  test('login page - form filled', async ({ page }) => {
    await page.goto('/login')

    // Fill form with valid credentials
    await page.fill('[data-testid="email-input"]', TEST_CREDENTIALS.email)
    await page.fill('[data-testid="password-input"]', TEST_CREDENTIALS.password)
    await waitForStableRender(page)

    await takePercySnapshot(page, '6. Login - Form Filled')
  })

  test('login - successful submission', async ({ page }) => {
    await page.goto('/login')

    // Fill and submit
    await page.fill('[data-testid="email-input"]', TEST_CREDENTIALS.email)
    await page.fill('[data-testid="password-input"]', TEST_CREDENTIALS.password)
    await page.click('[data-testid="login-button"]')

    // Wait for redirect to dashboard
    await page.waitForURL('**/dashboard')
    await waitForStableRender(page)

    // Verify we're logged in
    await expect(page.locator('[data-testid="dashboard"]')).toBeVisible()
    await takePercySnapshot(page, '7. Login - Success (Dashboard)')
  })
})
