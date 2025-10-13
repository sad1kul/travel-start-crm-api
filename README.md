# Travel CRM API

Travel CRM backend implemented with NestJS 10, Prisma, and PostgreSQL. The API powers the Travel Start CRM experience, covering authentication, customers, PNR management, booking flows, date changes, queues, payments, notes, and audit history.

## Features

- JWT-based authentication with refresh-token cookies and role-based guards
- In-memory data store for local exploration with Prisma schema and seed script ready for PostgreSQL
- Booking, pricing, and date-change flows backed by a mock provider adapter
- File uploads for attachments with local `uploads/` storage
- Comprehensive REST surface for customers, PNRs, queues, payments, notes, and audit logs
- OpenAPI 3.1 documentation served at `/openapi` and `/openapi.json`

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL 14+ (for Prisma-backed persistence)

### Installation

```bash
npm install
```

### Environment

Copy the example environment file and adjust as required:

```bash
cp .env.example .env
```

Environment variables of note:

- `PORT` – HTTP port (defaults to `4000`)
- `JWT_SECRET` – symmetric signing secret for JWT tokens
- `DATABASE_URL` – PostgreSQL connection string for Prisma
- `PROVIDER` – external provider identifier (`mock` by default)

### Database & Seed

Generate Prisma types and apply migrations:

```bash
npm run prisma:generate
npm run prisma:dev
```

Seed the database with baseline roles and users:

```bash
npm run seed
```

### Running the API

```bash
# development with live reload
npm run start:dev

# production build
npm run build
npm run start:prod
```

The API will be available at `http://localhost:4000/api`. Swagger UI is served at `http://localhost:4000/openapi` and the JSON schema at `http://localhost:4000/openapi.json`.

### Testing

```bash
npm test
npm run test:e2e
```

### OpenAPI Type Generation (Front-end)

The front-end can generate TypeScript types from the OpenAPI schema by fetching `http://localhost:4000/openapi.json`.

### File Uploads

Attachments are stored in the local `uploads/` directory. Replace the storage adapter when moving to S3 or another provider.

### Mock Provider

The mock provider supplies deterministic schedules, pricing, and date-change values for development. Swap the provider implementation via the `PROVIDER` environment variable.

## License

MIT
