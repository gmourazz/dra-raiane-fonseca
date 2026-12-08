import { chromium } from 'playwright';

const browser = await chromium.launch();
for (const width of [375, 600, 820]) {
  const page = await browser.newPage({ viewport: { width, height: 1000 } });
  await page.goto('http://localhost:4173/#depoimentos', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.querySelector('#depoimentos').scrollIntoView());
  await page.waitForTimeout(500);
  await page.screenshot({ path: `/tmp/cards_${width}.png` });
  await page.close();
}
console.log('done');
await browser.close();
