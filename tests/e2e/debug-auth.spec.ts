import { test, expect } from '@playwright/test'

test('Debug: Check authentication', async ({ page }) => {
  // Go to home
  await page.goto('/')
  await page.waitForLoadState('domcontentloaded')

  console.log('=== Starting Auth Debug ===')
  console.log('Current URL:', page.url())

  // Set auth in localStorage
  await page.evaluate(() => {
    const authData = {
      user: {
        id: 'test-user-1',
        name: 'Alex Johnson',
        email: 'demo@example.com',
        role: 'admin',
        avatar: null,
      },
      isAuthenticated: true,
      token: 'demo-test-token-12345',
    }
    localStorage.setItem('auth', JSON.stringify(authData))
    console.log('Auth set:', authData)
  })

  // Check what's in localStorage
  const authFromStorage = await page.evaluate(() => {
    return localStorage.getItem('auth')
  })
  console.log('Auth in localStorage:', authFromStorage)

  // Navigate to dashboard
  console.log('Navigating to /dashboard...')
  await page.goto('/dashboard')
  console.log('After navigation, URL:', page.url())

  // Wait a bit
  await page.waitForTimeout(2000)
  console.log('After wait, URL:', page.url())

  // Check what's visible
  const isDashboardVisible = await page.locator('[data-testid="dashboard"]').isVisible().catch(() => false)
  const isLoginVisible = await page.locator('[data-testid="login-form"]').isVisible().catch(() => false)

  console.log('Dashboard visible:', isDashboardVisible)
  console.log('Login form visible:', isLoginVisible)
  console.log('=== End Debug ===')
})
