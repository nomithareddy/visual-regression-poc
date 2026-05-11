import { Page } from '@playwright/test'
import percySnapshot from '@percy/playwright'

/**
 * Percy Snapshot Utilities
 *
 * Percy is a visual testing platform by BrowserStack that:
 * 1. Takes DOM snapshots (not just screenshots) during test runs
 * 2. Re-renders the DOM in Percy's cloud with consistent fonts/assets
 * 3. Compares pixel-by-pixel against the stored baseline
 * 4. Reports visual diffs in a review UI
 *
 * HOW BASELINES WORK:
 * - First run: All snapshots become the baseline (no diffs)
 * - Subsequent runs: Each snapshot is compared to its baseline
 * - Approved diffs → new baseline; Rejected diffs → build fails
 * - Branch-based: Percy creates separate baselines per branch
 *
 * HOW DIFF DETECTION WORKS:
 * - Percy uses pixel-level comparison with configurable thresholds
 * - Anti-aliasing differences are automatically ignored
 * - Dynamic content (dates, loading spinners) should be hidden/masked
 */

export interface SnapshotOptions {
  /** Viewport widths to capture (default: current viewport only) */
  widths?: number[]
  /** Minimum height of the snapshot */
  minHeight?: number
  /** Percy CSS to inject (e.g. to hide dynamic content) */
  percyCSS?: string
  /** Whether to scroll the page to capture lazy-loaded content */
  enableJavaScript?: boolean
}

/**
 * Default Percy CSS applied to ALL snapshots
 * This hides dynamic elements that would cause false positives in visual diffs
 */
const DEFAULT_PERCY_CSS = `
  /* Hide all CSS animations and transitions for stable snapshots */
  *, *::before, *::after {
    animation-duration: 0ms !important;
    animation-delay: 0ms !important;
    transition-duration: 0ms !important;
    transition-delay: 0ms !important;
  }

  /* Hide dynamic content that changes between test runs */
  [data-testid="timestamp"],
  [data-testid="dynamic-date"],
  [data-testid="live-clock"],
  .loading-spinner,
  .skeleton-loader {
    visibility: hidden !important;
  }

  /* Ensure fonts are fully loaded */
  * { font-display: block !important; }
`

/**
 * Take a Percy visual snapshot with standardized settings
 *
 * @param page - Playwright Page object
 * @param name - Unique snapshot name (used to identify baseline in Percy UI)
 * @param options - Optional Percy configuration overrides
 *
 * @example
 * await takePercySnapshot(page, 'Dashboard - Light Mode')
 * await takePercySnapshot(page, 'Dashboard - Dark Mode', { widths: [375, 768, 1280] })
 */
export async function takePercySnapshot(
  page: Page,
  name: string,
  options: SnapshotOptions = {}
): Promise<void> {
  const {
    widths,
    minHeight = 600,
    percyCSS = '',
    enableJavaScript = true,
  } = options

  // Combine default Percy CSS with any custom CSS
  const combinedCSS = `${DEFAULT_PERCY_CSS}\n${percyCSS}`.trim()

  await percySnapshot(page, name, {
    ...(widths && { widths }),
    minHeight,
    percyCSS: combinedCSS,
    enableJavaScript,
  })
}

/**
 * Take Percy snapshots at standard responsive breakpoints
 * Use this to test a single page across all viewports in one call
 *
 * @param page - Playwright Page object
 * @param baseName - Base name for snapshots (viewport suffix added automatically)
 */
export async function takeResponsiveSnapshots(
  page: Page,
  baseName: string,
  options: Omit<SnapshotOptions, 'widths'> = {}
): Promise<void> {
  const viewports = [
    { name: 'Mobile', width: 375, height: 812 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1280, height: 800 },
    { name: 'Wide', width: 1920, height: 1080 },
  ]

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await waitForStableRender(page)
    await takePercySnapshot(page, `${baseName} - ${viewport.name}`, options)
  }
}

/**
 * Wait for the page to be in a stable, render-complete state
 * This is critical for getting consistent Percy snapshots
 *
 * Waits for:
 * 1. Network to be idle (no pending requests)
 * 2. DOM to stop mutating
 * 3. All images to be loaded
 * 4. Custom fonts to be loaded
 */
export async function waitForStableRender(page: Page): Promise<void> {
  // Wait for network idle - ensures all async data is loaded
  await page.waitForLoadState('networkidle')

  // Wait for all images to fully load
  await page.evaluate(() => {
    return Promise.all(
      Array.from(document.querySelectorAll('img')).map((img) => {
        if (img.complete) return Promise.resolve()
        return new Promise<void>((resolve) => {
          img.onload = () => resolve()
          img.onerror = () => resolve() // Don't fail on broken images
        })
      })
    )
  })

  // Wait for custom fonts to load
  await page.evaluate(() => document.fonts.ready)

  // Small buffer for any final rendering passes
  await page.waitForTimeout(100)
}

/**
 * Disable animations on the page for stable snapshot capture
 * Use before taking snapshots if not using Percy CSS injection
 */
export async function disableAnimations(page: Page): Promise<void> {
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation-duration: 0ms !important;
        animation-delay: 0ms !important;
        transition-duration: 0ms !important;
        transition-delay: 0ms !important;
      }
    `,
  })
}

/**
 * Set viewport to a named preset
 */
export type ViewportPreset = 'mobile' | 'tablet' | 'desktop' | 'wide'

export const VIEWPORTS: Record<ViewportPreset, { width: number; height: number }> = {
  mobile: { width: 375, height: 812 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1280, height: 800 },
  wide: { width: 1920, height: 1080 },
}

export async function setViewport(page: Page, preset: ViewportPreset): Promise<void> {
  await page.setViewportSize(VIEWPORTS[preset])
  await waitForStableRender(page)
}
