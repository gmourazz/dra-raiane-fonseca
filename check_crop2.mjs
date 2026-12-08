import { chromium } from 'playwright';

const browser = await chromium.launch();
for (const width of [375, 600, 899]) {
  const page = await browser.newPage({ viewport: { width, height: 1200 } });
  await page.goto('http://localhost:4173/#depoimentos', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.querySelector('#depoimentos').scrollIntoView());
  await page.waitForTimeout(500);
  const el = await page.$('#depoimentos .container > div:first-child > div:first-child img');
  await el.screenshot({ path: `/tmp/crop_${width}.png` });
  await page.close();
}
console.log('done');
await browser.close();
