# Learning Playwright

A small collection of TypeScript examples for learning browser automation with
[Playwright](https://playwright.dev/).

## Requirements

- Node.js (LTS recommended)
- npm

## Setup

Install the project dependencies and Chromium browser:

```bash
npm ci
npx playwright install chromium
```

## Running the examples

The files ending in `.spec.ts` are Playwright Test specs and can be run with:

```bash
npx playwright test
```

Run one spec at a time:

```bash
npx playwright test tests/01_example.spec.ts
npx playwright test tests/04_tta_verify.spec.ts
```

`02_multiple_context.ts` and `03_normal_pw.ts` are standalone scripts rather
than Playwright Test specs. Run them with `tsx`:

```bash
npx --yes tsx tests/02_multiple_context.ts
npx --yes tsx tests/03_normal_pw.ts
```

The multiple-context example opens a visible browser, so it needs a graphical
desktop session. It also visits the external VWO login page. The verification
specs visit public websites and therefore require an internet connection.

## Examples

### 1. Basic page navigation and title assertion

File: [`tests/01_example.spec.ts`](tests/01_example.spec.ts)

Uses the Playwright Test `page` fixture to visit Playwright's website and
asserts that the page title contains “Playwright”.

```ts
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  // Browser, Context -> page
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

### 2. Multiple browser contexts

File: [`tests/02_multiple_context.ts`](tests/02_multiple_context.ts)

Creates separate admin and viewer browser contexts and pages, navigates both to
the VWO login page, then closes the contexts and browser.

```ts
import { chromium } from "@playwright/test";

async function multiUserTest() {
    let browser = await chromium.launch({ headless: false});
    //Admin
    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://app.vwo.com/login");
    console.log("Admin: on login page");

    // Viewer
    let viewerContext = await browser.newContext();
    let viewerPage = await viewerContext.newPage();
    await viewerPage.goto("https://app.vwo.com/login");
    console.log("Viewer: on login page");

    await adminContext.close();
    await viewerContext.close();
    await browser.close();
}
multiUserTest();
```

### 3. Launching Playwright without the test runner

File: [`tests/03_normal_pw.ts`](tests/03_normal_pw.ts)

Shows the lower-level browser lifecycle: launch Chromium, create a context and
page, visit Example Domain, print the title, and close resources in reverse
order.

```ts
import { chromium, Browser, BrowserContext, Page } from "playwright";

async function run() {
    let browser: Browser = await chromium.launch( {headless :false});
    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();

    await page.goto("https://example.com");
    console.log("Title:", await page.title());

    // Cleanup = Reverse order
    await page.close();
    await context.close();
    await browser.close();
}

run();
```

### 4. Visiting The Testing Academy

File: [`tests/04_tta_verify.spec.ts`](tests/04_tta_verify.spec.ts)

Uses the Playwright Test `page` fixture to navigate to The Testing Academy's
website.

```ts
import {test, expect} from '@playwright/test'

test('Verify the TheTestingAcademy works', async ({ page}) => {
    await page.goto("https://sdet.live");
});
```

## Project structure

```text
tests/
  01_example.spec.ts       # Playwright Test: page title assertion
  02_multiple_context.ts   # Standalone: separate browser contexts
  03_normal_pw.ts          # Standalone: browser lifecycle and page title
  04_tta_verify.spec.ts    # Playwright Test: website navigation
playwright.config.ts       # Test discovery and Chromium configuration
```
