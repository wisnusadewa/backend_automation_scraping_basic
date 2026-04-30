// src/scraper/processor/transform.ts
export const transformPrice = (price: string) => {
  return Number(price.replace(/[^\d]/g, ''))
}