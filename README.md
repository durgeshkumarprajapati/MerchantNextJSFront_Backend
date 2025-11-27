# Merchant Transaction Management System

Backend-driven system to manage merchants and their transactions using:

- PostgreSQL
- Next.js App Router
- TypeScript
- Prisma ORM
- Server Actions
- API Routes
- Swagger API Documentation

## Installation

1. Clone repo or extract this folder:

```bash
cd merchant-tx-system
```

2. Create `.env`:

```bash
cp .env.example .env
```

Update `DATABASE_URL` for your PostgreSQL instance.

3. Install dependencies:

```bash
npm install
```

4. Run Prisma migrations:

```bash
npx prisma migrate dev --name init
```

5. Seed database:

```bash
npx prisma db seed
```

6. Run dev server:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Prisma + PostgreSQL
- Zod for validation
- Swagger UI for API docs
- Vitest for tests

## Database Structure

### Merchant

- `id` (UUID, primary key)
- `name` (string)
- `email` (string, unique)
- `createdAt` (datetime)
- `updatedAt` (datetime)
- Relation: has many `Transaction`

### Transaction

- `id` (UUID, primary key)
- `merchantId` (UUID, FK -> Merchant.id)
- `amount` (decimal, > 0 enforced in validation)
- `currency` (string, default `INR`)
- `status` (enum: `SUCCESS`, `FAILED`, `PENDING`)
- `createdAt` (datetime)
- Indexes:
  - `(merchantId, createdAt)`
  - `(status)`

## API & Swagger

Swagger docs served at:

- UI: `http://localhost:3000/api-docs`
- JSON: `http://localhost:3000/api/swagger`

### Endpoints

- `POST /api/merchants`
- `GET /api/merchants?page&limit`
- `GET /api/merchants/{id}/transactions?page&limit&status&from&to`
- `POST /api/transactions`

Each endpoint documents:

- Description
- Request body format
- Response structure
- Pagination parameters
- Validation errors
- Example responses (via OpenAPI spec)

## Minimal Frontend Pages

- `/merchants` – view merchants with pagination and transaction summary
- `/merchant/[id]` – view transactions with filtering and pagination
- `/merchant/new` – create merchant (server action)
- `/transaction/new` – create transaction (server action)

## Tests

Run tests:

```bash
npm test
```

Tests cover validation rules for merchant and transaction creation.
