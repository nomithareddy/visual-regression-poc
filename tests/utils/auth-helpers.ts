import { Page, expect } from '@playwright/test'

/**
 * Authentication Test Utilities
 *
 * Provides reusable login helpers for visual regression tests.
 * Visual testing often requires authenticated states, so these
 * helpers ensure consistent login flow across all test suites.
 */

export interface LoginCredentials {
  email: string
  password: string
}

// Demo credentials used across all tests
export const TEST_CREDENTIALS: LoginCredentials = {
  email: 'demo@example.com',
  password: 'Demo@1234',
}

/**
 * Perform login via UI
 * Use this when you want to test the login page itself visually
 *
 * @param page - Playwright Page
 * @param credentials - Login credentials (defaults to demo credentials)
 */
export async function loginViaUI(
  page: Page,
  credentials: LoginCredentials = TEST_CREDENTIALS
): Promise<void> {
  await page.goto('/login')

  // Wait for login form to load
  await page.waitForSelector('[data-testid="login-form"]', { state: 'visible', timeout: 10000 })
  await page.waitForLoadState('domcontentloaded')

  // Fill in credentials
  await page.fill('[data-testid="email-input"]', credentials.email)
  await page.fill('[data-testid="password-input"]', credentials.password)

  // Click login button
  await page.click('[data-testid="login-button"]')

  // Wait for navigation to dashboard
  await page.waitForURL('**/dashboard', { timeout: 15000 })

  // Wait for dashboard to fully load
  await page.waitForSelector('[data-testid="dashboard"]', { state: 'visible', timeout: 10000 })
  await page.waitForLoadState('domcontentloaded')

  // Additional wait for any network requests
  try {
    await page.waitForLoadState('networkidle', { timeout: 5000 })
  } catch {
    // Ignore timeout
  }

  // Final buffer
  await page.waitForTimeout(1000)
}

/**
 * Set auth state via localStorage (faster than UI login)
 * Use this when you want to skip login and test authenticated pages directly
 *
 * @param page - Playwright Page
 */
export async function loginViaLocalStorage(page: Page): Promise<void> {
  // Set auth state before navigating
  await page.goto('/')

  await page.evaluate(() => {
    localStorage.setItem(
      'auth',
      JSON.stringify({
        user: {
          id: 'test-user-1',
          name: 'Alex Johnson',
          email: 'demo@example.com',
          role: 'admin',
          avatar: null,
        },
        isAuthenticated: true,
        token: 'demo-test-token-12345',
      })
    )
  })

  // Navigate to trigger auth check
  await page.goto('/dashboard')
  await page.waitForLoadState('networkidle')
}

/**
 * Clear auth state (logout)
 */
export async function logout(page: Page): Promise<void> {
  await page.evaluate(() => {
    localStorage.removeItem('auth')
  })
}

/**
 * Verify user is authenticated and on dashboard
 */
export async function verifyAuthenticated(page: Page): Promise<void> {
  await expect(page).toHaveURL(/dashboard/)
  await expect(page.locator('[data-testid="user-avatar"], [data-testid="navbar"]')).toBeVisible()
}
