import { test } from '@playwright/test'
import percySnapshot from '@percy/playwright'

test('Login Page', async ({ page }) => {
  await page.goto('http://localhost:3000/login')
  await page.waitForLoadState('networkidle')
  await percySnapshot(page, '1. Login Page')
})

test('Dashboard - After Login', async ({ page }) => {
  await page.goto('http://localhost:3000/login')
  await page.waitForLoadState('networkidle')

  // Fill and submit
  await page.fill('#email', 'demo@example.com')
  await page.fill('#password', 'demo123')
  await page.click('button[type=submit]')

  // Wait for dashboard
  await page.waitForURL('**/dashboard')
  await page.waitForLoadState('networkidle')

  await percySnapshot(page, '2. Dashboard')
})

test('Dashboard - Dark Mode', async ({ page }) => {
  await page.goto('http://localhost:3000/login')
  await page.waitForLoadState('networkidle')

  // Login
  await page.fill('#email', 'demo@example.com')
  await page.fill('#password', 'demo123')
  await page.click('button[type=submit]')

  // Wait for dashboard
  await page.waitForURL('**/dashboard')
  await page.waitForLoadState('networkidle')

  // Toggle dark mode
  await page.click('#theme-toggle')
  await page.waitForTimeout(500)

  await percySnapshot(page, '3. Dashboard Dark Mode')
})
