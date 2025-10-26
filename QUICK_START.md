# 🚀 Quick Start Guide

Get your OSARA backend up and running in minutes!

## Step 1: Prerequisites

Make sure you have installed:

- **Node.js** v16+ ([Download here](https://nodejs.org/))
- **MySQL** v8+ ([Download here](https://dev.mysql.com/downloads/))
- **Git** ([Download here](https://git-scm.com/))

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Configure Database

### Option A: Create MySQL Database Manually

1. Open MySQL:

```bash
mysql -u root -p
```

2. Create database:

```sql
CREATE DATABASE osara_store;
```

3. Create a MySQL user (optional but recommended):

```sql
CREATE USER 'osara_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON osara_store.* TO 'osara_user'@'localhost';
FLUSH PRIVILEGES;
```

### Option B: Use Existing Database

Just note your database credentials.

## Step 4: Set Environment Variables

1. Copy the example environment file:

```bash
# Windows
copy env.example .env

# Mac/Linux
cp env.example .env
```

2. Edit `.env` file with your database credentials:

```env
DATABASE_URL="mysql://osara_user:your_password@localhost:3306/osara_store"
JWT_SECRET="change-this-to-a-random-secret-string"
JWT_EXPIRES_IN="7d"
PORT=3000
NODE_ENV="development"
CORS_ORIGIN="*"
```

## Step 5: Set Up Database Schema

Generate Prisma Client:

```bash
npm run prisma:generate
```

Run migrations to create tables:

```bash
npm run prisma:migrate
```

When prompted, enter a name like: `init`

(Optional) Seed database with sample data:

```bash
npm run prisma:seed
```

This will create:

- Admin account: `admin@osara.com` / `admin123`
- 5 sample products

## Step 6: Create Admin Account

> **Note:** If you ran `npm run prisma:seed`, skip to Step 7. An admin account was already created.

Start the server:

```bash
npm run dev
```

Create an admin using curl, Postman, or any HTTP client:

```bash
curl -X POST http://localhost:3000/api/admin/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

Or using PowerShell (Windows):

```powershell
Invoke-RestMethod -Uri http://localhost:3000/api/admin/register -Method Post -Headers @{"Content-Type"="application/json"} -Body '{"email":"admin@example.com","password":"admin123"}'
```

## Step 7: Get Your JWT Token

Login to receive your authentication token:

```bash
curl -X POST http://localhost:3000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

Save the `token` from the response. You'll use it for authenticated requests.

## Step 8: Test the API

### Test Health Check

```bash
curl http://localhost:3000/health
```

### Create a Product

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Classic T-Shirt",
    "description": "Comfortable cotton t-shirt",
    "price": 29.99,
    "originalPrice": 39.99,
    "colors": ["red", "blue", "white"],
    "sizes": ["S", "M", "L", "XL"],
    "images": ["image1.jpg", "image2.jpg"],
    "category": "Clothing",
    "subCategory": "T-Shirts",
    "stock": 100
  }'
```

### Get All Products

```bash
curl http://localhost:3000/api/products
```

### Create an Order (No auth required)

```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": 1,
        "quantity": 2,
        "size": "M",
        "color": "blue"
      }
    ],
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "governorate": "Cairo",
    "city": "Nasr City",
    "address": "123 Main Street",
    "notes": "Please call before delivery"
  }'
```

### Get Dashboard Stats

```bash
curl http://localhost:3000/api/admin/dashboard/stats \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🎉 Success!

Your backend is now running at `http://localhost:3000`

## Next Steps

1. **Import Postman Collection** - Import `POSTMAN_COLLECTION.json` into Postman for easy API testing
2. **Explore Prisma Studio** - Run `npm run prisma:studio` to visually browse/edit data
3. **Read Full Documentation** - Check `README.md` for complete API documentation
4. **Connect Frontend** - Use this backend with your React/Vue/Angular frontend

## Common Issues

### Issue: "Client initialization error"

**Solution:** Make sure you ran `npm run prisma:generate`

### Issue: "Can't reach database server"

**Solution:**

- Check MySQL is running
- Verify DATABASE_URL in .env is correct
- Test MySQL connection: `mysql -u osara_user -p`

### Issue: "Column doesn't exist"

**Solution:** Run `npm run prisma:migrate` to sync database schema

### Issue: Port 3000 already in use

**Solution:** Change PORT in .env file to a different number (e.g., 3001)

## Development Commands

```bash
# Run in development mode with hot reload
npm run dev

# Generate Prisma Client (after schema changes)
npm run prisma:generate

# Create and run new migration
npm run prisma:migrate

# Open Prisma Studio (database GUI)
npm run prisma:studio

# Build for production
npm run build

# Run production build
npm start
```

## Production Deployment Tips

1. **Environment Variables:**

   - Use strong JWT_SECRET
   - Set NODE_ENV to "production"
   - Use production database URL
   - Configure CORS_ORIGIN to your frontend domain

2. **Security:**

   - Never commit .env file
   - Use environment variables on hosting platform
   - Enable SSL/HTTPS
   - Review rate limiting settings

3. **Database:**
   - Run migrations in production: `npx prisma migrate deploy`
   - Set up database backups
   - Monitor database performance

## Need Help?

- Check `README.md` for API documentation
- Use Postman collection for request examples
- Review error messages in console
- Check Prisma documentation: https://www.prisma.io/docs

---

**Happy coding! 🎊**
