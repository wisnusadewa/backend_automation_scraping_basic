import { productService } from '../modules/product/product.service';
import { ScrapedProduct } from '../modules/product/product.types';
import { scraperMapper } from './engines';
import { transformPrice } from './processor/transform';
import { validateProduct } from './processor/validate';

export const runScrape = async (source: string) => {
  const scraper = scraperMapper[source];

  if (!scraper) {
    throw new Error(`Scraper for ${source} not found`);
  }

  const rawData: ScrapedProduct[] = await scraper();
  console.log('SCRAPED:', rawData);

  for (const item of rawData) {
    if (!validateProduct(item)) continue;

    const transformed = {
      name: item.name,
      price: transformPrice(item.price),
      source,
      url: item.url,
      externalId: item.url,
    };

    console.log('UPSERT:', transformed);

    await productService.upsert(transformed);
  }
};
