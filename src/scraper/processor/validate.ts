// src/scraper/processor/validate.ts
export const validateProduct = (item: any) => {
  return item.name && item.price
}