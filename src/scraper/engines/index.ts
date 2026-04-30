import { scrapeBooks } from './books.scraper';
import { scrapeKopixa } from './kopixa.scraper';

export const scraperMapper: Record<string, Function> = {
  //   kopixa: scrapeKopixa,
  books: scrapeBooks,
};
