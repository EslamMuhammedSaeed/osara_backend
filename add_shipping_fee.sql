-- Add shippingFee column to order table
-- Run this with: mysql -u your_username -p osara_store < add_shipping_fee.sql

USE osara_store;

-- Check if column exists, if not add it
SET @dbname = DATABASE();
SET @tablename = 'order';
SET @columnname = 'shippingFee';

SET @preparedStatement = (
  SELECT IF(
    (
      SELECT COUNT(*) 
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE table_schema = @dbname
        AND table_name = @tablename
        AND column_name = @columnname
    ) > 0,
    'SELECT "Column already exists" AS Status;',
    'ALTER TABLE `order` ADD COLUMN `shippingFee` DOUBLE NOT NULL DEFAULT 0 AFTER `totalAmount`;'
  )
);

PREPARE stmt FROM @preparedStatement;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Show the table structure
DESCRIBE `order`;

