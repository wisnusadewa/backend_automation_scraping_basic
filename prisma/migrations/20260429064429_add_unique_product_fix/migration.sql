/*
  Warnings:

  - Made the column `externalId` on table `Product` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `Product` MODIFY `externalId` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE INDEX `Product_source_idx` ON `Product`(`source`);
