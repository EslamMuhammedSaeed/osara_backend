# 🚚 Shipping Fee Implementation Guide

## Overview

The order system now automatically calculates shipping fees based on the customer's city. Shipping fees are dynamically retrieved from the `consts.ts` file which contains all Egyptian cities with their respective fees.

## What Changed

### 1. Database Schema

Added `shippingFee` field to the Order model:

```prisma
model Order {
  id          Int         @id @default(autoincrement())
  totalAmount Float       // Includes products + shipping
  shippingFee Float       @default(0)
  status      String      @default("pending")
  // ... other fields
}
```

### 2. Order Calculation

- **Subtotal**: Sum of all product prices × quantities
- **Shipping Fee**: Based on city from `consts.ts`
- **Total Amount**: Subtotal + Shipping Fee

### 3. Color Format Support

Updated to accept color as an array in the request:

```json
{
  "color": ["#808000", "#FFFDD0"]
}
```

## API Changes

### Create Order Request

Your exact curl request now works perfectly:

```bash
curl 'http://localhost:3000/api/orders' \
  -H 'Authorization: Bearer YOUR_TOKEN' \
  -H 'Content-Type: application/json' \
  --data-raw '{
    "items": [
      {
        "productId": 8,
        "quantity": 1,
        "size": "L",
        "color": ["#808000", "#FFFDD0"]
      }
    ],
    "name": "eslam mohamed",
    "email": "eslam.muhammed.saeed@gmail.com",
    "phone": "+201115183212",
    "governorate": "القاهرة",
    "city": "15 مايو",
    "address": "esjahdjk"
  }'
```

### Response Format

```json
{
  "success": true,
  "data": {
    "id": 1,
    "totalAmount": 859,
    "shippingFee": 65,
    "status": "pending",
    "items": [...],
    "name": "eslam mohamed",
    "email": "eslam.muhammed.saeed@gmail.com",
    "phone": "+201115183212",
    "governorate": "القاهرة",
    "city": "15 مايو",
    "address": "esjahdjk",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "message": "Order created successfully"
}
```

## Shipping Fee Logic

### How It Works

1. **City Lookup**: When an order is created, the system looks up the city in `consts.ts`
2. **Fee Retrieval**: Finds the matching city (Arabic or English name)
3. **Default Fee**: If city not found, uses default fee of 60 EGP
4. **Total Calculation**: Adds shipping fee to product subtotal

### Example Cities & Fees

| City (Arabic)   | City (English) | Shipping Fee |
| --------------- | -------------- | ------------ |
| 15 مايو         | 15 May         | 65 EGP       |
| الازبكية        | Al Azbakeyah   | 60 EGP       |
| مدينة الشروق    | Shorouk        | 70 EGP       |
| القاهرة الجديدة | New Cairo      | 60 EGP       |

### Get All Cities with Shipping Fees

```bash
GET /api/orders/shipping-fees
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "governorate_id": "1",
      "nameAr": "15 مايو",
      "nameEn": "15 May",
      "shippingFee": 65
    },
    {
      "id": "2",
      "governorate_id": "1",
      "nameAr": "الازبكية",
      "nameEn": "Al Azbakeyah",
      "shippingFee": 60
    }
    // ... more cities
  ]
}
```

## Setup Instructions

### 1. Run Migration

```bash
npx prisma migrate dev --name add_shipping_fee
```

Or manually add the field:

```sql
ALTER TABLE `order` ADD COLUMN `shippingFee` DOUBLE NOT NULL DEFAULT 0;
```

### 2. Generate Prisma Client

```bash
npm run prisma:generate
```

### 3. Start Server

```bash
npm run dev
```

## Frontend Integration

### Display Shipping Fee to Users

```javascript
// Fetch shipping fees for a city
async function getShippingFee(cityName) {
  const response = await fetch(
    "http://localhost:3000/api/orders/shipping-fees"
  );
  const data = await response.json();

  const city = data.data.find(
    (c) => c.nameAr === cityName || c.nameEn === cityName
  );

  return city ? city.shippingFee : 60; // Default 60 EGP
}

// Calculate order total
function calculateTotal(items, shippingFee) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
  };
}
```

### Display in Cart/Checkout

```jsx
function OrderSummary({ items, city }) {
  const [shippingFee, setShippingFee] = useState(60);

  useEffect(() => {
    if (city) {
      getShippingFee(city).then(setShippingFee);
    }
  }, [city]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <div>Subtotal: {subtotal} EGP</div>
      <div>Shipping: {shippingFee} EGP</div>
      <div>Total: {subtotal + shippingFee} EGP</div>
    </div>
  );
}
```

## Order Flow with Shipping

1. **Customer adds items to cart**
2. **Customer enters shipping address (including city)**
3. **Frontend fetches shipping fee for selected city**
4. **Display breakdown**: Subtotal + Shipping = Total
5. **Customer confirms order**
6. **Backend calculates shipping fee** (for validation)
7. **Order created with shipping fee stored**

## Files Modified

✅ **prisma/schema.prisma** - Added shippingFee field  
✅ **src/utils/shipping.ts** - Shipping fee calculation logic  
✅ **src/modules/orders/order.service.ts** - Calculate and store shipping  
✅ **src/modules/orders/order.dto.ts** - Accept color array  
✅ **src/modules/orders/order.routes.ts** - New shipping-fees endpoint

## Testing

### Test Order with Shipping

```bash
# City: "15 مايو" = 65 EGP shipping
# Products: 794 EGP
# Total: 859 EGP (794 + 65)

curl 'http://localhost:3000/api/orders' \
  -H 'Content-Type: application/json' \
  --data-raw '{
    "items": [{"productId": 1, "quantity": 1, "size": "L"}],
    "name": "Test User",
    "email": "test@test.com",
    "phone": "+201234567890",
    "governorate": "القاهرة",
    "city": "15 مايو",
    "address": "Test Address"
  }'
```

### Verify Shipping Fee

Check response:

- `shippingFee`: 65
- `totalAmount`: Products + 65

## Production Considerations

### Update Shipping Fees

To update shipping fees, modify `src/utils/consts.ts`:

```typescript
{
  id: "1",
  governorate_id: "1",
  city_name_ar: "15 مايو",
  city_name_en: "15 May",
  shippingFees: 70, // Update this value
}
```

### Add New Cities

Add new entries to the `cities` array in `consts.ts`.

### Database Backups

Before migration, backup your database:

```bash
mysqldump -u user -p database_name > backup.sql
```

---

**🎉 Shipping fee calculation is now fully integrated!**

Your exact request format works perfectly, and shipping fees are automatically calculated based on city.
