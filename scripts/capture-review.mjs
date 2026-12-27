import { chromium } from '@playwright/test';

const browser = await chromium.launch();
for (const [name, width, height, path] of [
  ['home-desktop', 1440, 900, '/'],
  ['home-mobile', 375, 812, '/'],
  ['build-desktop', 1440, 900, '/roadmap/build/'],
  ['build-mobile', 375, 812, '/roadmap/build/'],
  ['toolkit-mobile', 375, 812, '/resources/presales/'],
]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:4173${path}`);
  await page.screenshot({ path: `test-results/${name}.png`, fullPage: false });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  process.stdout.write(`${name}: horizontal overflow ${overflow}px\n`);
  await page.close();
}
const printPage = await browser.newPage({ viewport: { width: 1024, height: 900 } });
await printPage.goto('http://127.0.0.1:4173/roadmap/build/');
await printPage.emulateMedia({ media: 'print' });
await printPage.screenshot({ path: 'test-results/build-print.png', fullPage: false });
await printPage.pdf({ path: 'test-results/build-print.pdf', format: 'A4', printBackground: true });
await printPage.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
await printPage.screenshot({ path: 'test-results/build-print-dark.png', fullPage: false });
process.stdout.write('build-print: captured CSS print view and PDF\n');
await printPage.close();
await browser.close();
