import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 375, height: 800 } });
page.on('pageerror', err => console.log('PAGEERROR:', err.message));
page.on('console', msg => { if (msg.type() === 'error') console.log('CONSOLE ERROR:', msg.text()) });
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const info = await page.evaluate(() => {
  const el = document.querySelector('#depoimentos');
  if (!el) return { found: false };
  el.scrollIntoView();
  const rect = el.getBoundingClientRect();
  const bg = getComputedStyle(el).backgroundColor;
  return { found: true, rect: { top: rect.top, bottom: rect.bottom }, bg, scrollY: window.scrollY };
});
console.log(JSON.stringify(info));
await page.waitForTimeout(1000);
await page.screenshot({ path: '/tmp/debug2_375.png' });
await browser.close();
