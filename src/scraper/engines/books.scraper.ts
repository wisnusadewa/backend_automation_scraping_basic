import { chromium } from 'playwright';

export const scrapeBooks = async () => {
  const browser = await chromium.launch({
    headless: true, // true tanpa UI, false dengan UI
  });

  const page = await browser.newPage();
  await page.goto('https://books.toscrape.com/');

  // tunggu element muncul
  await page.waitForSelector('.product_pod');
  const items = await page.$$('.product_pod');

  const result = [];

  for (const item of items) {
    const name = await item.$eval('h3 a', (el) => el.getAttribute('title'));
    const price = await item.$eval('.price_color', (el) => el.textContent);
    const relativeUrl = await item.$eval('h3 a', (el) => el.getAttribute('href') || '');

    const url = `https://books.toscrape.com/${relativeUrl}`;

    if (!name || !price || !url) continue;

    result.push({ name, price, url });
  }

  await browser.close();

  return result;
};
