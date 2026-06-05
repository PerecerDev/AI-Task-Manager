#!/usr/bin/env node
/**
 * Captures dashboard screenshot for README.
 * Requires dev server running on localhost:5173.
 */
import { chromium } from 'playwright';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const output = join(__dirname, '..', 'docs', 'assets', 'dashboard-preview.png');

mkdirSync(dirname(output), { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});

try {
  await page.goto('http://localhost:5173/login', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL('**/dashboard', { timeout: 15000 });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);

  await page.screenshot({
    path: output,
    type: 'png',
    fullPage: false,
  });

  console.log(`Screenshot saved: ${output}`);
} finally {
  await browser.close();
}
