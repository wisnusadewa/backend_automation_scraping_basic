/*
  Warnings:

  - A unique constraint covering the columns `[source,externalId]` on the table `Product` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX `Product_source_idx` ON `Product`;

-- CreateIndex
CREATE UNIQUE INDEX `Product_source_externalId_key` ON `Product`(`source`, `externalId`);
