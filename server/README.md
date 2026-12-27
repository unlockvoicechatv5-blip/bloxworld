# BLOCKVERSE API foundation

Node.js + Express + Prisma API foundation with PostgreSQL-backed users, opaque hashed sessions, project records and a ledger schema for future BOBUX accounting.

## Setup

1. Copy `.env.example` to `.env` and set a PostgreSQL connection string.
2. Install dependencies: `npm install` from this directory.
3. Generate Prisma client: `npm run db:generate`.
4. Create/apply a development migration: `npx prisma migrate dev --name init`.
5. Start the API: `npm run dev`.

The frontend currently remains a separate Vite app. Configure its API base URL and connect the account screens in a later integration pass.

## Current endpoints
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/avatar` and `PUT /api/avatar` — read/save user avatar preferences.
- `GET /api/auth/me`
- `GET /api/projects`
- `POST /api/projects`

## Important limitations
This is an initial API scaffold. Before public deployment, add email verification and recovery, CSRF protection appropriate to the deployment topology, stricter origin configuration, automated auth/authorization tests, request logging with secret redaction, session cleanup jobs, migrations in CI, and production security review. The BOBUX table is a schema foundation only; there are no wallet or purchase endpoints. Do not use this service with real user data until those gates are completed.
