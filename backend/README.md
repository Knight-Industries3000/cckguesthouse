# CCK Overnight Stay — Backend

Production-ready REST API for the **CCK Overnight Stay** luxury boutique guesthouse.

## Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 20 + TypeScript |
| Framework | Express.js |
| Database | PostgreSQL 16 + Prisma ORM |
| Cache | Redis 7 |
| Auth | JWT (Access 15m / Refresh 7d) + bcrypt |
| Payments | Stripe (Payment Intents + Webhooks) |
| Storage | Cloudinary |
| Email | SendGrid |
| Validation | Zod |
| Logging | Pino |
| Docs | Swagger / OpenAPI 3.0 |
| Containers | Docker + Docker Compose |
| Tests | Jest + Supertest |

## Architecture

```
src/
├── config/         # env, database, redis, cloudinary, stripe, swagger, logger
├── middleware/     # auth (JWT + RBAC), error handler, rate limiters
├── repositories/   # data access layer (Prisma queries)
├── services/       # business logic
├── controllers/    # HTTP layer
├── routes/         # Express routers
├── validators/     # Zod schemas
├── utils/          # errors, response helpers, helpers
└── __tests__/      # integration + unit tests
```

## Quick Start

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Fill in your credentials
```

### 3. Start with Docker (recommended)
```bash
docker-compose up -d
```

### 4. Or run locally
```bash
# Start Postgres + Redis (Docker)
docker-compose up -d db redis

# Run migrations
npm run prisma:migrate

# Seed the database (creates admin + 5 rooms)
npm run prisma:seed

# Start dev server
npm run dev
```

## API Documentation

Once running, visit: **http://localhost:5000/api/docs**

## API Routes

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Register guest |
| POST | /api/auth/login | Public | Login |
| POST | /api/auth/refresh | Public | Refresh tokens |
| POST | /api/auth/logout | Guest | Logout |
| GET | /api/auth/me | Guest | Get profile |
| GET | /api/rooms | Public | List rooms (filterable) |
| GET | /api/rooms/:id | Public | Get room |
| POST | /api/rooms | Admin | Create room |
| PUT | /api/rooms/:id | Admin | Update room |
| DELETE | /api/rooms/:id | Admin | Soft-delete room |
| POST | /api/bookings/check-availability | Public | Check availability |
| POST | /api/bookings/manage | Public | Manage booking (no auth) |
| POST | /api/bookings | Guest | Create booking |
| GET | /api/bookings | Guest/Admin | My bookings / All bookings |
| GET | /api/bookings/:id | Guest/Admin | Get booking |
| PATCH | /api/bookings/:id/cancel | Guest/Admin | Cancel booking |
| PATCH | /api/bookings/:id/status | Admin | Update status |
| POST | /api/payments/create-intent | Guest | Create Stripe intent |
| POST | /api/payments/webhook | Stripe | Webhook handler |
| GET | /api/payments/:bookingId | Guest | Get payment |
| GET | /api/admin/stats | Admin | Dashboard stats |
| GET | /api/admin/revenue | Admin | Monthly revenue |
| GET | /api/admin/checkins | Admin | Today's check-ins |
| GET | /api/admin/calendar | Admin | Occupancy calendar |
| GET | /api/guests | Admin | All guests |
| GET | /api/guests/:id | Self/Admin | Guest profile |
| PUT | /api/guests/:id | Self/Admin | Update guest |
| POST | /api/uploads/room-image | Admin | Upload room image |
| POST | /api/uploads/room-gallery | Admin | Upload gallery images |

## Default Admin Credentials (after seed)

```
Email: admin@cckovernightstay.com
Password: Admin@1234!
```

## Tests

```bash
npm test
npm run test:coverage
```
