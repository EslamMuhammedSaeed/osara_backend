-- AlterTable: Add shippingFee column to order table
ALTER TABLE `order` ADD COLUMN `shippingFee` DOUBLE NOT NULL DEFAULT 0;
