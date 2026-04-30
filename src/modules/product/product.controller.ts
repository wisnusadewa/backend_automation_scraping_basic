// import { prisma } from "../../config/database"
import { Request, Response } from 'express';
import { prisma } from '../../config/database';

export const getProduct = async (req: Request, res: Response) => {
  const product = await prisma.product.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
  res.json(product);
};
