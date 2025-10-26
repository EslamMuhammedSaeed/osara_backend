# 🔄 API Flow & Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                              │
│                  (Frontend/Mobile App)                      │
└─────────────────────────────┬───────────────────────────────┘
                              │ HTTP/HTTPS
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                     EXPRESS SERVER                          │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              MIDDLEWARE LAYER                        │  │
│  │  • Helmet (Security Headers)                         │  │
│  │  • CORS (Cross-Origin)                              │  │
│  │  • Body Parser (JSON/URL Encoded)                   │  │
│  │  • Rate Limiter (Request Throttling)                │  │
│  └──────────────────────────────────────────────────────┘  │
│                              ↓                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              ROUTING LAYER                           │  │
│  │  • /api/admin/*    → Admin Routes                   │  │
│  │  • /api/products/* → Product Routes                 │  │
│  │  • /api/orders/*   → Order Routes                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                              ↓                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │          AUTHENTICATION MIDDLEWARE                   │  │
│  │  • JWT Token Verification                           │  │
│  │  • Admin Authorization                              │  │
│  └──────────────────────────────────────────────────────┘  │
│                              ↓                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            CONTROLLER LAYER                          │  │
│  │  • Request Handling                                  │  │
│  │  • Input Validation (Zod)                           │  │
│  │  • Response Formatting                              │  │
│  └──────────────────────────────────────────────────────┘  │
│                              ↓                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │             SERVICE LAYER                            │  │
│  │  • Business Logic                                    │  │
│  │  • Data Processing                                   │  │
│  │  • Transaction Management                           │  │
│  └──────────────────────────────────────────────────────┘  │
│                              ↓                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │          PRISMA ORM LAYER                           │  │
│  │  • Type-Safe Queries                                │  │
│  │  • Database Operations                              │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────────┬───────────────────────────────┘
                              │ TCP/IP
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                      MySQL DATABASE                         │
│  Tables: Admin, Product, Order, OrderItem                   │
└─────────────────────────────────────────────────────────────┘
```

## Request Flow Examples

### Example 1: Public Request (Get Products)

```
1. Client Request
   GET /api/products?page=1&limit=10

2. Express Middleware
   ✓ Helmet (Security headers)
   ✓ CORS (Allow origin)
   ✓ Rate Limiter (Check limits)

3. Router
   Match route: GET /api/products

4. Controller: product.controller.ts
   - Parse query parameters
   - Validate with Zod schema

5. Service: product.service.ts
   - Build Prisma query
   - Apply filters and pagination

6. Prisma ORM
   SELECT * FROM Product
   WHERE ...
   LIMIT 10 OFFSET 0

7. Response
   {
     "success": true,
     "data": {
       "products": [...],
       "pagination": {...}
     }
   }
```

### Example 2: Protected Request (Create Product)

```
1. Client Request
   POST /api/products
   Headers: { Authorization: "Bearer <token>" }
   Body: { name: "T-Shirt", price: 29.99, ... }

2. Express Middleware
   ✓ Helmet
   ✓ CORS
   ✓ Body Parser
   ✓ Rate Limiter

3. Router
   Match route: POST /api/products

4. Auth Middleware
   - Extract JWT token
   - Verify token
   - Add admin info to request
   ✓ Authorized

5. Controller: product.controller.ts
   - Parse request body
   - Validate with createProductSchema

6. Service: product.service.ts
   - Process business logic
   - Prepare data for database

7. Prisma ORM
   INSERT INTO Product (name, price, ...)
   VALUES (...)

8. Response
   {
     "success": true,
     "data": { id: 1, name: "T-Shirt", ... },
     "message": "Product created successfully"
   }
```

### Example 3: Order Creation (Transaction)

```
1. Client Request
   POST /api/orders
   Body: {
     items: [{ productId: 1, quantity: 2 }],
     name: "John", email: "...", ...
   }

2. Express Middleware Stack

3. Router → Controller

4. Service: order.service.ts

   BEGIN TRANSACTION

   Step 1: Validate Products
   - Check each product exists
   - Verify stock availability
   - Calculate total amount

   Step 2: Create Order
   INSERT INTO Order (...)

   Step 3: Create Order Items
   INSERT INTO OrderItem (...)

   Step 4: Update Stock
   UPDATE Product SET stock = stock - quantity

   COMMIT TRANSACTION

5. Response
   {
     "success": true,
     "data": {
       id: 1,
       totalAmount: 59.98,
       items: [...]
     }
   }
```

## Authentication Flow

```
┌──────────────┐
│   Client     │
└──────┬───────┘
       │
       │ POST /api/admin/login
       │ { email, password }
       ↓
┌──────────────────────────┐
│  Admin Controller        │
│  - Validate input        │
└──────┬───────────────────┘
       ↓
┌──────────────────────────┐
│  Admin Service           │
│  - Find admin by email   │
│  - Compare password      │
│  - Generate JWT token    │
└──────┬───────────────────┘
       ↓
┌──────────────────────────┐
│  Response                │
│  { token: "eyJ..." }     │
└──────┬───────────────────┘
       │
       │ Client stores token
       │
       ↓
┌──────────────────────────┐
│  Future Requests         │
│  Header: Authorization:  │
│  Bearer <token>          │
└──────────────────────────┘
```

## Error Handling Flow

```
                    ┌─────────────────┐
                    │   Any Error     │
                    └────────┬────────┘
                             ↓
                    ┌─────────────────┐
                    │ Error Handler   │
                    │  Middleware     │
                    └────────┬────────┘
                             ↓
                    ┌─────────────────┐
              ┌─────┤  Error Type?    ├─────┐
              │     └─────────────────┘     │
              ↓                             ↓
    ┌──────────────────┐         ┌──────────────────┐
    │   Zod Error      │         │  Prisma Error    │
    │   (Validation)   │         │  (Database)      │
    └────────┬─────────┘         └────────┬─────────┘
             ↓                            ↓
    ┌──────────────────┐         ┌──────────────────┐
    │  400 Bad Request │         │  409 Conflict    │
    │  Validation err  │         │  404 Not Found   │
    └────────┬─────────┘         └────────┬─────────┘
             │                            │
             └──────────┬─────────────────┘
                        ↓
              ┌───────────────────┐
              │  Format Response  │
              │  { success: false,│
              │    error: "..." } │
              └───────────────────┘
```

## Module Interaction

```
┌─────────────────────────────────────────────────────────┐
│                    Admin Module                         │
│  ┌────────┐  ┌────────┐  ┌─────────┐  ┌────────────┐  │
│  │  DTO   │→ │Service │→ │Controller│→ │   Routes   │  │
│  └────────┘  └────┬───┘  └─────────┘  └────────────┘  │
└─────────────────────┼───────────────────────────────────┘
                      ↓
              ┌───────────────┐
              │  Prisma ORM   │
              └───────┬───────┘
                      ↓
┌─────────────────────────────────────────────────────────┐
│                  Products Module                        │
│  ┌────────┐  ┌────────┐  ┌─────────┐  ┌────────────┐  │
│  │  DTO   │→ │Service │→ │Controller│→ │   Routes   │  │
│  └────────┘  └────┬───┘  └─────────┘  └────────────┘  │
└─────────────────────┼───────────────────────────────────┘
                      ↓
              ┌───────────────┐
              │  Prisma ORM   │
              └───────┬───────┘
                      ↓
┌─────────────────────────────────────────────────────────┐
│                   Orders Module                         │
│  ┌────────┐  ┌────────┐  ┌─────────┐  ┌────────────┐  │
│  │  DTO   │→ │Service │→ │Controller│→ │   Routes   │  │
│  └────────┘  └────┬───┘  └─────────┘  └────────────┘  │
└─────────────────────┼───────────────────────────────────┘
                      ↓
              ┌───────────────┐
              │  Prisma ORM   │
              └───────┬───────┘
                      ↓
              ┌───────────────┐
              │    MySQL DB   │
              └───────────────┘
```

## Data Flow: Create Order Example

```
Client
  ↓ (1) POST /api/orders + order data

Express App
  ↓ (2) Apply middleware

Order Router
  ↓ (3) Route to controller

Order Controller
  ↓ (4) Validate with Zod

Order Service
  ↓ (5) Validate products exist
  ├─→ (6a) Query Product table
  │     ↓
  │   Check stock
  │     ↓
  ├←─ (6b) Return product data
  │
  ↓ (7) Start transaction
  ├─→ (8a) Create Order record
  ├─→ (8b) Create OrderItem records
  ├─→ (8c) Update Product stock
  ↓ (9) Commit transaction

Order Controller
  ↓ (10) Format response

Express App
  ↓ (11) Send JSON response

Client
  (12) Receive order confirmation
```

## Security Layers

```
┌────────────────────────────────────────┐
│         Security Layer 1:              │
│         Helmet Headers                 │
│  • Content Security Policy             │
│  • X-Frame-Options                     │
│  • X-Content-Type-Options             │
└───────────────┬────────────────────────┘
                ↓
┌────────────────────────────────────────┐
│         Security Layer 2:              │
│         CORS Policy                    │
│  • Allowed origins                     │
│  • Allowed methods                     │
└───────────────┬────────────────────────┘
                ↓
┌────────────────────────────────────────┐
│         Security Layer 3:              │
│         Rate Limiting                  │
│  • General: 100 req/15min             │
│  • Auth: 5 req/15min                  │
└───────────────┬────────────────────────┘
                ↓
┌────────────────────────────────────────┐
│         Security Layer 4:              │
│         JWT Authentication             │
│  • Token verification                  │
│  • Admin authorization                 │
└───────────────┬────────────────────────┘
                ↓
┌────────────────────────────────────────┐
│         Security Layer 5:              │
│         Input Validation               │
│  • Zod schema validation              │
│  • Type safety                        │
└───────────────┬────────────────────────┘
                ↓
┌────────────────────────────────────────┐
│         Security Layer 6:              │
│         Password Security              │
│  • Bcrypt hashing                     │
│  • Salt rounds: 10                    │
└────────────────────────────────────────┘
```

## Database Relations

```
┌─────────────┐
│    Admin    │
│─────────────│
│ id (PK)     │
│ email       │
│ password    │
└─────────────┘


┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Product   │←────│  OrderItem   │────→│    Order    │
│─────────────│ 1:N │──────────────│ N:1 │─────────────│
│ id (PK)     │     │ id (PK)      │     │ id (PK)     │
│ name        │     │ productId(FK)│     │ totalAmount │
│ price       │     │ orderId (FK) │     │ status      │
│ stock       │     │ quantity     │     │ customer    │
│ ...         │     │ price        │     │ address     │
└─────────────┘     └──────────────┘     └─────────────┘
```

## Validation Pipeline

```
Request Body
     ↓
┌─────────────────┐
│  Zod Schema     │
└────────┬────────┘
         │
    ┌────┴────┐
    │ Valid?  │
    └────┬────┘
         │
    ┌────┴────┐
   NO         YES
    │          │
    ↓          ↓
┌────────┐  ┌──────────┐
│ Return │  │ Continue │
│ 400    │  │ to       │
│ Error  │  │ Service  │
└────────┘  └──────────┘
```

---

This architecture ensures:

- ✅ **Separation of Concerns** - Each layer has specific responsibility
- ✅ **Scalability** - Easy to add new modules
- ✅ **Security** - Multiple layers of protection
- ✅ **Maintainability** - Clear structure and flow
- ✅ **Type Safety** - TypeScript + Zod + Prisma
