import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 375, height: 1000 } });
page.on('console', msg => console.log('CONSOLE:', msg.type(), msg.text()));
page.on('pageerror', err => console.log('PAGEERROR:', err.message));
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.evaluate(() => document.querySelector('#depoimentos').scrollIntoView());
await page.waitForTimeout(800);
await page.screenshot({ path: '/tmp/debug_375.png' });
await browser.close();
