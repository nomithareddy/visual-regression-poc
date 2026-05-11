# 🎨 Visual Regression Testing POC

A production-style visual regression testing setup using **React + Vite**, **Playwright**, **BrowserStack Percy**, and **GitHub Actions CI/CD**.

## What This Project Demonstrates

| Feature | Technology |
|---|---|
| React app with multiple pages/components | React 18 + Vite + TypeScript |
| End-to-end testing | Playwright |
| Visual snapshot testing | BrowserStack Percy |
| Responsive testing (mobile/tablet/desktop) | Playwright + Percy |
| Dark/light mode regression | CSS variables + Percy |
| CI/CD automation | GitHub Actions |
| Containerized testing | Docker + docker-compose |

---

## Project Structure

```
visual-regression-poc/
├── src/                          # React application
│   ├── components/               # Reusable UI components
│   │   ├── Sidebar.tsx           #   ← Responsive navigation sidebar
│   │   ├── Navbar.tsx            #   ← Top navbar with theme toggle
│   │   ├── Modal.tsx             #   ← Dialog with backdrop
│   │   ├── StatCard.tsx          #   ← Dashboard metric cards
│   │   └── DataTable.tsx         #   ← Sortable data grid
│   ├── pages/                    # Route-level page components
│   │   ├── LoginPage.tsx         #   ← Auth with error states
│   │   ├── DashboardPage.tsx     #   ← Full dashboard with stats + table
│   │   └── ProfilePage.tsx       #   ← User profile card + tabs
│   ├── hooks/                    # Custom React hooks
│   │   ├── useAuth.tsx           #   ← Auth state management
│   │   └── useTheme.tsx          #   ← Dark/light theme
│   └── styles/
│       └── globals.css           #   ← CSS variables, design tokens
│
├── tests/
│   ├── e2e/                      # Playwright test suites
│   │   ├── login.spec.ts         #   ← Login page visual tests
│   │   ├── dashboard.spec.ts     #   ← Dashboard visual tests
│   │   ├── components.spec.ts    #   ← Modal, navbar, cards
│   │   └── responsive.spec.ts    #   ← Systematic responsive tests
│   ├── utils/                    # Reusable test helpers
│   │   ├── percy-helpers.ts      #   ← Percy snapshot wrappers
│   │   └── auth-helpers.ts       #   ← Login utilities
│   └── fixtures/
│       └── visual-test.ts        #   ← Custom Playwright fixtures
│
├── .github/
│   └── workflows/
│       └── visual-regression.yml #   ← CI/CD pipeline
│
├── playwright.config.ts          # Playwright + multi-viewport config
├── .percy.yml                    # Percy configuration
├── vite.config.ts                # Vite build config
├── Dockerfile                    # Multi-stage Docker build
└── docker-compose.yml            # Local Docker orchestration
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+
- A BrowserStack account (for Percy visual testing)

### 1. Install Dependencies

```bash
git clone https://github.com/your-org/visual-regression-poc.git
cd visual-regression-poc
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install --with-deps chromium
```

### 3. Configure Environment

```bash
cp .env.example .env
# Edit .env and add your PERCY_TOKEN
```

### 4. Start Development Server

```bash
npm run dev
# App runs at http://localhost:3000
# Login with: demo@example.com / Demo@1234
```

### 5. Build & Preview (Required for Tests)

```bash
npm run build
npm run preview
# App runs at http://localhost:4173
```

---

## Running Tests

### Run Playwright Tests (No Percy)

```bash
# All tests
npm run test

# With interactive UI
npm run test:ui

# Headed browser (see what's happening)
npm run test:headed

# Debug mode
npm run test:debug

# Specific test file
npx playwright test tests/e2e/login.spec.ts

# Specific project (viewport)
npx playwright test --project=mobile
npx playwright test --project=tablet
npx playwright test --project=desktop
```

### Run with Percy (Visual Snapshots)

```bash
# Set your token
export PERCY_TOKEN=your_token_here

# Run all tests with Percy snapshot upload
npm run percy:test

# Run specific viewport only
npm run percy:test:mobile
npm run percy:test:tablet
npm run percy:test:desktop
```

### View Test Report

```bash
npm run test:report
# Opens HTML report at http://localhost:9323
```

---

## Percy Setup

### Step 1: Create a Percy Project

1. Go to [percy.io](https://percy.io) (BrowserStack Percy)
2. Sign in with your BrowserStack account
3. Click **New Project**
4. Choose **Web** → **Playwright**
5. Give it a name: `visual-regression-poc`

### Step 2: Get Your Percy Token

1. In your Percy project, go to **Settings**
2. Copy the **Project Token** (format: `percy_...`)

### Step 3: Set the Token Locally

```bash
# Option A: .env file (recommended)
echo "PERCY_TOKEN=percy_your_token_here" >> .env

# Option B: export in shell
export PERCY_TOKEN=percy_your_token_here
```

### Step 4: Run Your First Percy Build (Baseline Generation)

```bash
npm run build
npx percy exec -- npx playwright test
```

Percy will:
1. Upload all snapshots → these become your **baseline**
2. Show "X new snapshots" (no diffs on first run)
3. Display a build URL to view snapshots in Percy UI

### Step 5: Make a UI Change and Run Again

```bash
# Make a visual change in the app (e.g. change a color in globals.css)
npm run build
npx percy exec -- npx playwright test
```

Percy will:
1. Compare new snapshots against the baseline
2. Highlight changed pixels in red/green
3. Show side-by-side diff view in the Percy UI
4. Return a non-zero exit code if there are unreviewed diffs

### Step 6: Review and Approve Diffs

1. Open the Percy build URL (printed in terminal output)
2. Review each snapshot
3. Click **Approve** for intentional changes
4. Approved diffs become the new baseline

---

## GitHub Actions Setup

### Step 1: Add PERCY_TOKEN Secret

1. Go to your GitHub repo → **Settings**
2. **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Name: `PERCY_TOKEN`
5. Value: Your Percy project token

### Step 2: Push to GitHub

```bash
git add .
git commit -m "Add visual regression testing"
git push origin main
```

The pipeline will automatically:
- Build the app
- Run Playwright tests
- Upload Percy snapshots
- Post a comment on PRs with a link to the Percy diff review

### Pipeline Triggers

| Trigger | Action |
|---|---|
| Push to `main` | Full visual regression run |
| Push to `develop` | Full visual regression run |
| Pull Request | Run + post Percy review link as PR comment |
| Push to `feature/**` | Full visual regression run |
| Manual (`workflow_dispatch`) | Run on demand |

---

## Docker Usage

### Run Tests in Docker

```bash
# Set your Percy token
export PERCY_TOKEN=percy_your_token_here

# Build and run tests
docker compose run --rm tests

# Run without Percy (no token needed)
docker compose run --rm tests npx playwright test
```

### Start App in Docker

```bash
docker compose up app
# App available at http://localhost:4173
```

### Build Production Image

```bash
docker build --target runner -t vr-poc:prod .
docker run -p 4173:4173 vr-poc:prod
```

---

## Visual Regression Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    VISUAL REGRESSION WORKFLOW                    │
└─────────────────────────────────────────────────────────────────┘

Developer pushes code changes
          │
          ▼
  GitHub Actions triggers
  visual-regression.yml
          │
          ▼
  npm ci + npm run build
          │
          ▼
  vite preview starts at
  http://localhost:4173
          │
          ▼
  npx percy exec ──────────────────────────────┐
          │                                     │
          ▼                                     │
  npx playwright test                   Percy agent starts
          │                             listening on localhost
          │                                     │
          ▼                                     │
  page.goto('/dashboard')                       │
  waitForStableRender()                         │
  percySnapshot(page, 'Dashboard')  ────────────►
          │                             Percy captures DOM
          │                             + CSS + assets
          ▼                                     │
  More test steps...                            │
          │                                     ▼
          ▼                             Percy uploads snapshot
  Tests complete                        to BrowserStack cloud
          │                                     │
          ▼                                     ▼
  Playwright report                   Percy renders snapshot
  saved as artifact                   in headless Chrome
                                               │
                                               ▼
                                   Compare pixel-by-pixel
                                   against stored baseline
                                               │
                                    ┌──────────┴──────────┐
                                    │                      │
                                    ▼                      ▼
                              No differences         Differences found
                                    │                      │
                                    ▼                      ▼
                              ✅ Build passes       Review in Percy UI
                                                          │
                                                 ┌────────┴────────┐
                                                 │                  │
                                                 ▼                  ▼
                                           ✅ Approve         ❌ Reject
                                           (new baseline)   (fix regression)
```

---

## How Screenshot Diffing Works

Percy uses a **pixel-level diff algorithm**:

1. **Capture**: Percy takes a DOM snapshot (not a raw screenshot) — it captures the full HTML, CSS, and assets
2. **Render**: Percy re-renders the DOM in their cloud infrastructure with a standardized Chrome instance, ensuring consistent font rendering and pixel density
3. **Compare**: Each pixel is compared between the baseline and new snapshot
4. **Threshold**: Minor anti-aliasing differences are automatically ignored
5. **Report**: Changed regions are highlighted with colored overlays in the review UI

### What Causes False Positives?

These common issues cause diff noise — the project handles them all:

| Issue | Solution in this project |
|---|---|
| CSS animations | Disabled via Percy CSS injection (`animation-duration: 0ms`) |
| Timestamp/date values | Hidden via `data-testid` selectors in Percy CSS |
| Loading spinners | Hidden via `.loading-spinner` in Percy CSS |
| Font loading | `document.fonts.ready` awaited in `waitForStableRender()` |
| Image loading | All `<img>` load events awaited |
| Network requests | `waitForLoadState('networkidle')` called before snapshot |
| Viewport differences | Fixed viewport sizes in Playwright project config |

---

## Extending to a Custom Visual Testing Platform

This POC is designed to be the foundation for a custom in-house solution:

### Adding More Pages

```typescript
// tests/e2e/new-page.spec.ts
import { test } from '@playwright/test'
import { takePercySnapshot } from '../utils/percy-helpers'
import { loginViaLocalStorage } from '../utils/auth-helpers'

test('new feature page', async ({ page }) => {
  await loginViaLocalStorage(page)
  await page.goto('/new-feature')
  await takePercySnapshot(page, 'New Feature - Default State')
})
```

### Adding New Viewports

In `playwright.config.ts`, add a new project:

```typescript
{
  name: 'ultrawide',
  use: {
    viewport: { width: 2560, height: 1440 },
    contextOptions: { reducedMotion: 'reduce' },
  },
},
```

### Stage vs Prod Comparison

To compare staging vs production:

```bash
# Run against staging
BASE_URL=https://staging.yourapp.com npx percy exec -- npx playwright test

# Run against production
BASE_URL=https://yourapp.com npx percy exec -- npx playwright test
```

Configure Percy branches to compare:
```yaml
# .percy.yml
percy:
  target-branch: main  # production baseline
```

---

## Troubleshooting

### "PERCY_TOKEN not found"

```bash
# Check if token is set
echo $PERCY_TOKEN

# Set it
export PERCY_TOKEN=percy_your_actual_token
```

### "No snapshots were captured"

Ensure `@percy/playwright` is installed and imported correctly:

```typescript
import percySnapshot from '@percy/playwright'
```

### "Tests pass but Percy shows no diffs"

Percy only shows diffs when:
- There IS a baseline (you've run at least once before)
- `PERCY_TOKEN` is set and valid
- `percy exec --` is wrapping the playwright command

### "Playwright can't find the app"

```bash
# Build first
npm run build

# Then start preview
npm run preview

# In another terminal, run tests
npm test
```

### "Visual diffs on every run"

Common causes and fixes:
- **Dynamic dates**: Add `[data-testid="dynamic-date"]` to Percy CSS hide list
- **Fonts not loading**: Check `document.fonts.ready` is awaited
- **Animations**: Verify `reducedMotion: 'reduce'` is in Playwright config
- **Network content**: Use `waitForLoadState('networkidle')` before snapshot

### Percy build is "pending" forever

This usually means the `percy exec` process didn't finish cleanly. Check:
1. The test command exited cleanly
2. No hung processes
3. Network connectivity to `percy.io`

---

## Commands Reference

```bash
# Development
npm run dev              # Start Vite dev server (port 3000)
npm run build            # Build production bundle
npm run preview          # Serve production build (port 4173)

# Testing
npm run test             # Run Playwright tests
npm run test:ui          # Playwright interactive UI mode
npm run test:headed      # Run with visible browser
npm run test:debug       # Debug mode with Playwright inspector
npm run test:report      # Open HTML test report

# Percy Visual Testing
npm run percy:test           # Run all tests with Percy
npm run percy:test:mobile    # Mobile viewport only
npm run percy:test:tablet    # Tablet viewport only
npm run percy:test:desktop   # Desktop viewport only

# Docker
docker compose up app                 # Start app container
docker compose run --rm tests         # Run tests in container
docker compose run --rm dev           # Start dev server in container
```

---

## Tech Stack Details

| Technology | Version | Purpose |
|---|---|---|
| React | 18.x | UI framework |
| Vite | 5.x | Build tool & dev server |
| TypeScript | 5.x | Type safety |
| React Router | 6.x | Client-side routing |
| Playwright | 1.40+ | E2E browser automation |
| @percy/playwright | 1.x | Percy SDK for Playwright |
| @percy/cli | 1.27+ | Percy command-line runner |
| GitHub Actions | - | CI/CD pipeline |
| Docker | - | Containerization |

---

## License

MIT — See LICENSE file.
