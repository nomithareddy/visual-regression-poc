import { test, expect } from '@playwright/test'
import { loginViaUI, TEST_CREDENTIALS } from '../utils/auth-helpers'

test('DEBUG: Check what happens after login', async ({ page }) => {
  console.log('Starting login...')

  // Go to login page
  await page.goto('/login')
  console.log('On page:', page.url())

  // Fill credentials
  await page.fill('[data-testid="email-input"]', TEST_CREDENTIALS.email)
  await page.fill('[data-testid="password-input"]', TEST_CREDENTIALS.password)
  console.log('Filled credentials')

  // Click login
  await page.click('[data-testid="login-button"]')
  console.log('Clicked login button')

  // Wait and see where we end up
  await page.waitForTimeout(2000)
  console.log('After 2 sec, page URL:', page.url())
  console.log('Page title:', await page.title())

  // Check what elements are visible
  const dashboard = page.locator('[data-testid="dashboard"]')
  const loginForm = page.locator('[data-testid="login-form"]')

  console.log('Dashboard visible:', await dashboard.isVisible().catch(() => false))
  console.log('Login form visible:', await loginForm.isVisible().catch(() => false))

  // Take screenshot
  await page.screenshot({ path: 'debug-screenshot.png' })
  console.log('Screenshot saved to debug-screenshot.png')
})
