# 🔧 Fix Migration Error - Add Shipping Fee

## The Problem

The migration is failing because it's trying to create a unique constraint that already exists (`admin_email_key`).

## Solution: Manual Column Addition

Since the migration is causing issues with existing constraints, let's manually add just the `shippingFee` column:

### Option 1: Using MySQL Command Line

1. **Connect to MySQL:**

   ```bash
   mysql -u your_username -p
   ```

2. **Select your database:**

   ```sql
   USE osara_store;
   ```

3. **Add the column:**

   ```sql
   ALTER TABLE `order` ADD COLUMN `shippingFee` DOUBLE NOT NULL DEFAULT 0 AFTER `totalAmount`;
   ```

4. **Verify the column was added:**

   ```sql
   DESCRIBE `order`;
   ```

5. **Exit MySQL:**
   ```sql
   EXIT;
   ```

### Option 2: Using Prisma Studio

1. **Run Prisma Studio:**

   ```bash
   npx prisma studio
   ```

2. This won't let you add columns directly, so use Option 1 or 3.

### Option 3: Using a Database GUI Tool

If you're using a tool like MySQL Workbench, phpMyAdmin, or DBeaver:

1. Open your database `osara_store`
2. Find the `order` table
3. Add a new column:
   - Name: `shippingFee`
   - Type: `DOUBLE`
   - Default: `0`
   - Not Null: Yes

### After Adding the Column

1. **Generate Prisma Client:**

   ```bash
   npm run prisma:generate
   ```

2. **Verify everything is in sync:**

   ```bash
   npx prisma db pull
   ```

3. **Start your server:**
   ```bash
   npm run dev
   ```

## Quick SQL Script

If you want to run this as a script, create a file `add_column.sql`:

```sql
-- Check if column exists before adding
SET @dbname = 'osara_store';
SET @tablename = 'order';
SET @columnname = 'shippingFee';
SET @preparedStatement = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (column_name = @columnname)
  ) > 0,
  "SELECT 1",
  CONCAT("ALTER TABLE ", @tablename, " ADD ", @columnname, " DOUBLE NOT NULL DEFAULT 0 AFTER totalAmount")
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;
```

Then run:

```bash
mysql -u your_username -p osara_store < add_column.sql
```

## Alternative: Reset and Start Fresh (Only if Development)

⚠️ **WARNING: This will delete all data!**

If this is a development database and you don't mind losing data:

```bash
# Reset the database
npx prisma migrate reset

# This will:
# 1. Drop the database
# 2. Create a new database
# 3. Run all migrations
# 4. Run seeds (if configured)
```

## Verify It Works

After adding the column, test the order creation:

```bash
curl 'http://localhost:3000/api/orders' \
  -H 'Content-Type: application/json' \
  --data-raw '{
    "items": [{"productId": 1, "quantity": 1}],
    "name": "Test User",
    "email": "test@test.com",
    "phone": "+201234567890",
    "governorate": "القاهرة",
    "city": "15 مايو",
    "address": "Test Address"
  }'
```

You should see `shippingFee: 65` in the response!

## Why This Happened

The error occurred because:

1. Your database already had the unique constraint on `admin.email`
2. Prisma's migration tried to recreate it
3. MySQL doesn't allow duplicate key names

By manually adding just the column, we avoid the constraint recreation issue.

---

**After you add the column, your shipping fee system will work perfectly! 🎉**
