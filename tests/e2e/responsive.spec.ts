import { test } from '@playwright/test'
import {
  takePercySnapshot,
  waitForStableRender,
  VIEWPORTS,
} from '../utils/percy-helpers'
import { loginViaUI } from '../utils/auth-helpers'

test.describe('Responsive Testing', () => {
  test('dashboard at tablet viewport', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.tablet)
    await loginViaUI(page)
    await waitForStableRender(page)
    await takePercySnapshot(page, '9. Dashboard - Tablet Viewport')
  })
})
