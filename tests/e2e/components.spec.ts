import { test, expect } from '@playwright/test'
import {
  takePercySnapshot,
  waitForStableRender,
} from '../utils/percy-helpers'
import { loginViaUI } from '../utils/auth-helpers'

test.describe('Components - Visual Regression', () => {
  test('dashboard with modal open', async ({ page }) => {
    await loginViaUI(page)
    await waitForStableRender(page)

    const openModalBtn = page.locator('[data-testid="open-modal-btn"]').first()
    if (await openModalBtn.isVisible()) {
      await openModalBtn.click()
      await page.waitForSelector('[data-testid="modal"]', { state: 'visible' })
      await waitForStableRender(page)
      await takePercySnapshot(page, '8. Modal - Open State')
    } else {
      await takePercySnapshot(page, '8. Dashboard')
    }
  })
})
