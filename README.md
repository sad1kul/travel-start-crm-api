# Travel Start CRM API

A plug-ready REST API for the Travel Start CRM Angular frontend. It provides authentication,
dashboard statistics, queue data, recent PNRs, and activity feeds against seeded in-memory data so
you can connect the frontend immediately. The architecture is intentionally layered so the in-memory
store can be swapped for a persistent database (Postgres, etc.) with minimal changes.

## Tech stack

- Node.js + TypeScript (ESM)
- Express 4 with Zod validation
- JWT access tokens + httpOnly refresh cookies
- Helmet, CORS, cookie parsing, and request logging middleware
- Vitest + Supertest for integration testing

## Getting started

```bash
npm install
npm run dev
```

The server listens on `http://localhost:4000` by default. Update `.env` to change the port or any
secrets. The Angular frontend expects the same origin settings configured here (`FRONTEND_ORIGIN`).

### Environment variables

Copy `.env.example` to `.env` and adjust as needed:

| Variable                | Description                                                |
| ----------------------- | ---------------------------------------------------------- |
| `PORT`                  | API port (default `4000`)                                  |
| `JWT_SECRET`            | Secret for signing 15-minute access tokens                 |
| `REFRESH_TOKEN_SECRET`  | Reserved for longer-lived refresh token handling           |
| `REFRESH_TOKEN_TTL_DAYS`| Refresh cookie lifetime in days (default `7`)              |
| `FRONTEND_ORIGIN`       | Allowed CORS origin (default `http://localhost:4200`)      |

> **Note**: Secrets in `.env.example` are placeholders—replace them in real environments.

### Seeded credentials

The API starts with a single demo user:

- Office ID: `DXB123`
- Agent ID: `AG-4581`
- Password: `test1234`

Login returns an `accessToken` and sets a `refreshToken` cookie, matching the Angular client’s
expectations.

## Available scripts

| Command           | Description                                              |
| ----------------- | -------------------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload (via `tsx`)         |
| `npm run build`   | Type-check and emit compiled output to `dist/`           |
| `npm run start`   | Run the compiled server from `dist/`                     |
| `npm run lint`    | Type-check only (`tsc --noEmit`)                         |
| `npm run test`    | Run Vitest integration specs                             |

## API overview

All protected routes require a `Bearer` access token obtained from `/auth/login` or `/auth/refresh`.

| Method | Endpoint              | Notes                                                  |
| ------ | --------------------- | ------------------------------------------------------ |
| POST   | `/auth/login`         | Validate credentials, set refresh cookie, return user |
| POST   | `/auth/refresh`       | Rotate refresh token, issue new access token          |
| POST   | `/auth/logout`        | Clear refresh cookie and revoke token                 |
| GET    | `/stats/dashboard`    | Dashboard KPI data                                     |
| GET    | `/queues`             | Queue snapshot with filters `limit`, `type`, `aging`  |
| GET    | `/pnr/recent`         | Recent PNRs (`limit` query)                            |
| GET    | `/activity/recent`    | Recent activity (`limit` query)                        |

## Testing

```bash
npm run test
```

Vitest boots the Express app in-memory and exercises the login → refresh → protected route flow so
you can be confident the Angular frontend will connect successfully.

## Future enhancements

- Replace the in-memory data store in `src/shared/data/store.ts` with a real database implementation
- Add role-based authorization checks using `req.user.roles`
- Expand test coverage to additional endpoints and edge cases

Enjoy building!
