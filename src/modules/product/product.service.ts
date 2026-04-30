import { productRepository } from './product.repository';

export const productService = {
  upsert: async (data: any) => {
    try {
      const result = await productRepository.upsert(data);
      console.log('DB UPSERT:', result);
      return result;
    } catch (error) {
      console.error('DB UPSERT ERROR:', error);
      throw error;
    }
  },
};
