import { chromium } from 'playwright';
const browser = await chromium.launch();

async function shot(width, selector, outPath) {
  const page = await browser.newPage({ viewport: { width, height: 1400 } });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const el = await page.$(selector);
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await el.screenshot({ path: outPath });
  await page.close();
}

await shot(375, '#faq .container', '/tmp/v2_faq_375.png');
await shot(820, '#faq .container', '/tmp/v2_faq_820.png');
await shot(1440, '#faq .container', '/tmp/v2_faq_1440.png');

await browser.close();
console.log('done');
