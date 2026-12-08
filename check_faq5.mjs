import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 375, height: 1100 } });
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
const info = await page.evaluate(() => {
  const c = document.querySelector('#faq .container');
  const cs = getComputedStyle(c);
  const kids = Array.from(c.children).map(ch => ({ tag: ch.tagName, width: ch.getBoundingClientRect().width, height: ch.getBoundingClientRect().height }));
  return { gridTemplateColumns: cs.gridTemplateColumns, gap: cs.gap, containerWidth: c.getBoundingClientRect().width, kids };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
