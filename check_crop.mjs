import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 820, height: 1180 } });
await page.goto('http://localhost:4173/#depoimentos', { waitUntil: 'networkidle' });
await page.evaluate(() => document.querySelector('#depoimentos').scrollIntoView());
await page.waitForTimeout(800);

const el = await page.$('#depoimentos .container > div:first-child > div:first-child img');
await el.screenshot({ path: '/tmp/crop_current.png' });
console.log('saved current crop screenshot');

await browser.close();
