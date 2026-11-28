import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';

const url = process.argv[2];
if (!url) {
  throw new Error('Usage: node scripts/frontend-smoke.mjs http://localhost:5173');
}

const browser = await chromium.launch({
  headless: true,
  ...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}),
});

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  const response = await page.goto(url);
  assert.equal(response.status(), 200);
  await page.getByRole('heading', { level: 1 }).waitFor();

  const state = async (count) => {
    await page.waitForFunction((value) =>
      document.querySelector('[aria-label="Count"]')?.textContent?.trim() === String(value)
      && document.querySelector('[aria-label="Double count"]')?.textContent?.trim() === String(value * 2),
    count);
  };
  const increase = page.getByRole('button', { name: 'Increase', exact: true });
  const decrease = page.getByRole('button', { name: 'Decrease', exact: true });
  const reset = page.getByRole('button', { name: 'Reset', exact: true });

  await state(0);
  await increase.click();
  await state(1);
  await increase.click();
  await state(2);
  await decrease.click();
  await state(1);
  await reset.click();
  await state(0);
  await decrease.click();
  await state(-1);
  await reset.click();
  await state(0);
  await increase.focus();
  await page.keyboard.press('Enter');
  await state(1);
  await decrease.focus();
  await page.keyboard.press('Space');
  await state(0);
  await increase.click();
  await state(1);
  await page.reload();
  await state(0);

  await page.setViewportSize({ width: 375, height: 812 });
  await increase.click();
  await state(1);
  await reset.click();
  await state(0);
  assert.ok(await page.evaluate(() =>
    document.documentElement.scrollWidth <= window.innerWidth), 'Mobile layout overflows');
  assert.deepEqual(errors, [], 'Unexpected browser errors');

  if (process.env.SCREENSHOT_DIR) {
    await mkdir(process.env.SCREENSHOT_DIR, { recursive: true });
    const title = (await page.title()).replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    await page.screenshot({ path: join(process.env.SCREENSHOT_DIR, `${title}.png`), fullPage: true });
  }
  console.log(`PASS ${await page.title()}: state updates, derived values, reset, keyboard, reload, mobile layout; no browser errors`);
} finally {
  await browser.close();
}
