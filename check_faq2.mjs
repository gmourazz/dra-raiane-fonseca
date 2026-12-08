import { chromium } from 'playwright';
const browser = await chromium.launch();
for (const width of [375, 600, 820]) {
  const page = await browser.newPage({ viewport: { width, height: 1100 } });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.evaluate(() => document.querySelector('#faq').scrollIntoView());
  await page.waitForTimeout(600);
  // re-correct in case layout shifted after fonts/images settled
  await page.evaluate(() => document.querySelector('#faq').scrollIntoView());
  await page.waitForTimeout(500);
  await page.screenshot({ path: `/tmp/faq2_${width}.png` });
  await page.close();
}
await browser.close();
