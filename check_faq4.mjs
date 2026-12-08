import { chromium } from 'playwright';
const browser = await chromium.launch();
for (const width of [375, 600, 820]) {
  const page = await browser.newPage({ viewport: { width, height: 1100 } });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  await page.locator('#faq').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `/tmp/faq4_${width}.png` });
  await page.close();
}
await browser.close();
