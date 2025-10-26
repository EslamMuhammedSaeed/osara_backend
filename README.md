# OSARA Backend - Online Store API

A complete Node.js + Express + Prisma + MySQL backend for an online store application built with TypeScript following clean architecture principles.

## 🚀 Features

- **Clean Architecture** - Modular folder structure with separation of concerns
- **TypeScript** - Full type safety
- **Prisma ORM** - Type-safe database access with MySQL
- **JWT Authentication** - Secure admin authentication
- **Request Validation** - Using Zod for schema validation
- **Security** - Helmet, CORS, Rate limiting
- **Error Handling** - Centralized error handling with custom error classes
- **Pagination & Filtering** - Advanced product and order queries

## 📦 Tech Stack

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- MySQL
- JWT (jsonwebtoken)
- Bcrypt
- Zod
- Helmet
- CORS
- Express Rate Limit

## 🗂️ Project Structure

```
src/
├── app.ts                  # Express app setup
├── server.ts               # Server entry point
├── config/
│   └── prisma.ts          # Prisma client configuration
├── modules/
│   ├── admin/             # Admin module
│   │   ├── admin.controller.ts
│   │   ├── admin.service.ts
│   │   ├── admin.routes.ts
│   │   └── admin.dto.ts
│   ├── products/          # Products module
│   │   ├── product.controller.ts
│   │   ├── product.service.ts
│   │   ├── product.routes.ts
│   │   └── product.dto.ts
│   └── orders/            # Orders module
│       ├── order.controller.ts
│       ├── order.service.ts
│       ├── order.routes.ts
│       └── order.dto.ts
├── middlewares/
│   ├── auth.ts            # JWT authentication
│   ├── errorHandler.ts    # Centralized error handling
│   └── rateLimiter.ts     # Rate limiting
└── utils/
    ├── jwt.ts             # JWT utilities
    ├── hash.ts            # Password hashing
    └── response.ts        # Response helpers
```

## 🛠️ Setup

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd osara_backend_2
```

2. **Install dependencies**

```bash
npm install
```

3. **Environment Configuration**

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="mysql://user:password@localhost:3306/osara_store"

# JWT Secret
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Server
PORT=3000
NODE_ENV="development"

# CORS
CORS_ORIGIN="http://localhost:3000"
```

4. **Database Setup**

Generate Prisma Client:

```bash
npm run prisma:generate
```

Run database migrations:

```bash
npm run prisma:migrate
```

(Optional) Open Prisma Studio to view/edit data:

```bash
npm run prisma:studio
```

5. **Create an Admin Account**

You can create an admin account by making a POST request to `/api/admin/register` or using Prisma Studio.

## 🚦 Running the Application

### Development Mode

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Documentation

### Base URL

```
http://localhost:3000/api
```

### Response Format

**Success Response:**

```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Error message",
  "details": { ... }
}
```

---

## 🔐 Admin Endpoints

### Register Admin

```http
POST /api/admin/register
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}
```

### Login

```http
POST /api/admin/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "admin": {
      "id": 1,
      "email": "admin@example.com",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### Get Admin Profile

```http
GET /api/admin/profile
Authorization: Bearer <token>
```

### Get Dashboard Stats

```http
GET /api/admin/dashboard/stats
Authorization: Bearer <token>
```

**Response:**

```json
{
  "success": true,
  "data": {
    "totalOrders": 150,
    "pendingOrders": 25,
    "totalProducts": 80,
    "totalRevenue": 45678.50,
    "recentOrders": [ ... ]
  }
}
```

---

## 🛍️ Product Endpoints

### Get All Products (Public)

```http
GET /api/products?page=1&limit=10&category=clothing&minPrice=10&maxPrice=100&search=shirt&sortBy=price&sortOrder=asc
```

**Query Parameters:**

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `category` - Filter by category
- `subCategory` - Filter by sub-category
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `search` - Search in name and description
- `sortBy` - Sort by field (createdAt, price, name)
- `sortOrder` - Sort order (asc, desc)

**Response:**

```json
{
  "success": true,
  "data": {
    "products": [ ... ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "totalPages": 5
    }
  }
}
```

### Get Product by ID (Public)

```http
GET /api/products/:id
```

### Get Categories (Public)

```http
GET /api/products/categories
```

### Create Product (Admin)

```http
POST /api/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Classic T-Shirt",
  "description": "Comfortable cotton t-shirt",
  "price": 29.99,
  "originalPrice": 39.99,
  "colors": ["red", "blue", "white"],
  "sizes": ["S", "M", "L", "XL"],
  "images": ["image1.jpg", "image2.jpg"],
  "category": "Clothing",
  "subCategory": "T-Shirts",
  "material": "100% Cotton",
  "style": "Casual",
  "fit": "Regular",
  "stock": 100
}
```

### Update Product (Admin)

```http
PUT /api/products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "price": 24.99,
  "stock": 150
}
```

### Delete Product (Admin)

```http
DELETE /api/products/:id
Authorization: Bearer <token>
```

---

## 📦 Order Endpoints

### Create Order (Public)

```http
POST /api/orders
Content-Type: application/json

{
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "size": "M",
      "color": "blue"
    },
    {
      "productId": 2,
      "quantity": 1,
      "size": "L",
      "color": "red"
    }
  ],
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "governorate": "Cairo",
  "city": "Nasr City",
  "address": "123 Main Street, Apt 4B",
  "notes": "Please call before delivery"
}
```

### Get All Orders (Admin)

```http
GET /api/orders?page=1&limit=10&status=pending&sortBy=createdAt&sortOrder=desc
Authorization: Bearer <token>
```

**Query Parameters:**

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `status` - Filter by status (pending, processing, shipped, delivered, cancelled)
- `sortBy` - Sort by field (createdAt, totalAmount)
- `sortOrder` - Sort order (asc, desc)

### Get Order by ID (Admin)

```http
GET /api/orders/:id
Authorization: Bearer <token>
```

### Update Order Status (Admin)

```http
PATCH /api/orders/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "processing"
}
```

**Valid statuses:** `pending`, `processing`, `shipped`, `delivered`, `cancelled`

### Delete Order (Admin)

```http
DELETE /api/orders/:id
Authorization: Bearer <token>
```

Note: Only pending or cancelled orders can be deleted.

---

## 🔒 Authentication

Protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

Get the token by logging in through `/api/admin/login`.

## 🛡️ Security Features

- **Helmet** - Sets various HTTP headers for security
- **CORS** - Configured Cross-Origin Resource Sharing
- **Rate Limiting** - 100 requests per 15 minutes for API, 5 for auth routes
- **Password Hashing** - Bcrypt with salt rounds
- **JWT** - Secure token-based authentication

## ⚠️ Error Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict (duplicate records)
- `429` - Too Many Requests
- `500` - Internal Server Error

## 🧪 Database Schema

The database includes the following models:

- **Admin** - Admin users with email and password
- **Product** - Products with details, pricing, and inventory
- **Order** - Customer orders with delivery information
- **OrderItem** - Individual items within an order

See `prisma/schema.prisma` for the complete schema definition.

## 📝 Sample Workflow

1. **Create an admin account:**

   ```bash
   POST /api/admin/register
   ```

2. **Login to get token:**

   ```bash
   POST /api/admin/login
   ```

3. **Create products:**

   ```bash
   POST /api/products (with token)
   ```

4. **Customers browse products:**

   ```bash
   GET /api/products (no token needed)
   ```

5. **Customer places order:**

   ```bash
   POST /api/orders (no token needed)
   ```

6. **Admin views and manages orders:**

   ```bash
   GET /api/orders (with token)
   PATCH /api/orders/:id/status (with token)
   ```

7. **View dashboard statistics:**
   ```bash
   GET /api/admin/dashboard/stats (with token)
   ```

## 🤝 Contributing

Feel free to submit issues and pull requests.

## 📄 License

ISC

---

**Built with ❤️ using Node.js, Express, Prisma, and TypeScript**
