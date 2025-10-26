# 📁 Project Structure

Complete file and folder structure of the OSARA Backend application:

```
osara_backend_2/
│
├── prisma/
│   ├── schema.prisma              # Prisma database schema
│   └── seed.ts                    # Database seed script
│
├── src/
│   ├── config/
│   │   └── prisma.ts             # Prisma client configuration
│   │
│   ├── middlewares/
│   │   ├── auth.ts               # JWT authentication middleware
│   │   ├── errorHandler.ts      # Global error handling middleware
│   │   └── rateLimiter.ts        # Rate limiting middleware
│   │
│   ├── modules/
│   │   ├── admin/
│   │   │   ├── admin.controller.ts   # Admin request handlers
│   │   │   ├── admin.service.ts      # Admin business logic
│   │   │   ├── admin.routes.ts       # Admin route definitions
│   │   │   └── admin.dto.ts          # Admin data validation schemas
│   │   │
│   │   ├── products/
│   │   │   ├── product.controller.ts # Product request handlers
│   │   │   ├── product.service.ts    # Product business logic
│   │   │   ├── product.routes.ts     # Product route definitions
│   │   │   └── product.dto.ts        # Product data validation schemas
│   │   │
│   │   └── orders/
│   │       ├── order.controller.ts   # Order request handlers
│   │       ├── order.service.ts      # Order business logic
│   │       ├── order.routes.ts       # Order route definitions
│   │       └── order.dto.ts          # Order data validation schemas
│   │
│   ├── utils/
│   │   ├── jwt.ts                # JWT token utilities
│   │   ├── hash.ts               # Password hashing utilities
│   │   └── response.ts           # HTTP response helpers
│   │
│   ├── app.ts                    # Express app configuration
│   └── server.ts                 # Server entry point
│
├── .gitignore                    # Git ignore rules
├── env.example                   # Environment variables template
├── nodemon.json                  # Nodemon configuration
├── package.json                  # Node.js dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── README.md                     # Complete API documentation
├── QUICK_START.md               # Quick start guide
├── PROJECT_STRUCTURE.md         # This file
└── POSTMAN_COLLECTION.json      # Postman API collection
```

## 📂 Directory Descriptions

### `/prisma`

Contains Prisma ORM configuration and database-related files.

- `schema.prisma` - Database schema definition with models for Admin, Product, Order, OrderItem
- `seed.ts` - Script to populate database with sample data

### `/src/config`

Application configuration files.

- `prisma.ts` - Prisma client singleton instance

### `/src/middlewares`

Express middleware functions that process requests before they reach route handlers.

- `auth.ts` - Validates JWT tokens and adds admin info to request
- `errorHandler.ts` - Catches and formats all application errors
- `rateLimiter.ts` - Limits request rates to prevent abuse

### `/src/modules`

Feature modules organized by domain. Each module follows the same pattern:

- **Controller** - Handles HTTP requests/responses
- **Service** - Contains business logic and database operations
- **Routes** - Defines API endpoints
- **DTO** - Zod schemas for request validation

#### `/src/modules/admin`

Admin authentication and dashboard functionality.

- Login/Register
- Dashboard statistics
- Admin profile

#### `/src/modules/products`

Product catalog management.

- CRUD operations
- Filtering and pagination
- Category listing

#### `/src/modules/orders`

Order processing and management.

- Create orders
- Update order status
- Order listing with filters

### `/src/utils`

Reusable utility functions.

- `jwt.ts` - Token generation and verification
- `hash.ts` - Password hashing and comparison
- `response.ts` - Standardized API response formatting

### Root Files

#### Configuration Files

- `.gitignore` - Excludes node_modules, dist, .env from git
- `tsconfig.json` - TypeScript compiler settings
- `nodemon.json` - Development server auto-reload config
- `package.json` - Dependencies, scripts, and project metadata

#### Documentation Files

- `README.md` - Complete API documentation with all endpoints
- `QUICK_START.md` - Step-by-step setup instructions
- `POSTMAN_COLLECTION.json` - Ready-to-import API collection
- `PROJECT_STRUCTURE.md` - This file
- `env.example` - Template for environment variables

## 🔄 Request Flow

Here's how a typical request flows through the application:

```
1. HTTP Request
   ↓
2. Express App (app.ts)
   ↓
3. Security Middleware (helmet, cors)
   ↓
4. Body Parser
   ↓
5. Rate Limiter
   ↓
6. Route Handler
   ↓
7. Authentication Middleware (if protected)
   ↓
8. Controller Method
   ↓
9. DTO Validation (Zod)
   ↓
10. Service Method
    ↓
11. Prisma Database Operation
    ↓
12. Response Formatter
    ↓
13. HTTP Response
```

## 🎯 Design Patterns Used

### Clean Architecture

- Separation of concerns with distinct layers
- Business logic isolated in services
- Controllers only handle HTTP

### Repository Pattern

- Prisma acts as data access layer
- Services abstract database operations

### DTO Pattern

- Zod schemas validate and type input data
- Type safety from request to database

### Dependency Injection

- Services instantiated in controllers
- Easily testable and mockable

### Middleware Pattern

- Cross-cutting concerns (auth, errors, rate limiting)
- Reusable across routes

## 📦 Module Architecture

Each module follows this structure:

```
module/
├── module.dto.ts       # Zod validation schemas
├── module.service.ts   # Business logic & DB operations
├── module.controller.ts # HTTP request handling
└── module.routes.ts    # Route definitions
```

This structure ensures:

- **Single Responsibility** - Each file has one job
- **Easy Testing** - Services can be tested independently
- **Scalability** - New features follow same pattern
- **Maintainability** - Easy to find and modify code

## 🚀 Adding New Features

To add a new module (e.g., "reviews"):

1. Create folder: `src/modules/reviews/`
2. Add files:
   - `review.dto.ts` - Validation schemas
   - `review.service.ts` - Business logic
   - `review.controller.ts` - Request handlers
   - `review.routes.ts` - Route definitions
3. Update `src/app.ts` to include routes
4. Add Prisma model to `schema.prisma`
5. Run migration: `npm run prisma:migrate`

## 📚 Key Dependencies

### Runtime Dependencies

- **express** - Web framework
- **@prisma/client** - Database ORM
- **jsonwebtoken** - JWT authentication
- **bcrypt** - Password hashing
- **zod** - Schema validation
- **helmet** - Security headers
- **cors** - Cross-origin requests
- **express-rate-limit** - Rate limiting
- **dotenv** - Environment variables

### Development Dependencies

- **typescript** - Type safety
- **ts-node** - TypeScript execution
- **nodemon** - Auto-reload in development
- **prisma** - Database toolkit
- **@types/** - TypeScript type definitions

---

**This structure provides a solid foundation for a scalable, maintainable backend application!**
