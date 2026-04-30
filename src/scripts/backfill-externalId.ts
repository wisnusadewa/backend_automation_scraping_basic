import { prisma } from '../config/database';

async function backfill() {
  const products = await prisma.product.findMany({
    where: {
      externalId: null,
    },
  });

  for (const product of products) {
    await prisma.product.update({
      where: { id: product.id },
      data: {
        externalId: product.id, // sementara pakai url
      },
    });
  }
}

backfill()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
