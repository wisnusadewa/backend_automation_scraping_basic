import { prisma } from '../../config/database';

export const productRepository = {
  upsert: (data: any) => {
    return prisma.product.upsert({
      where: {
        source_externalId: {
          source: data.source,
          externalId: data.externalId,
        },
      },
      update: {
        name: data.name,
        price: data.price,
        url: data.url,
      },
      create: {
        name: data.name,
        price: data.price,
        source: data.source,
        url: data.url,
        externalId: data.externalId,
      },
    });
  },
};
