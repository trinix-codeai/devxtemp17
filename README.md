# Solo Not Alone

Production-oriented monorepo starter for the Solo Not Alone platform.

## Stack
- Frontend: Next.js 15, React 19, TypeScript, Tailwind, Redux Toolkit, TanStack Query
- Backend: Express 5, TypeScript, Prisma, PostgreSQL, Redis, Socket.IO, Passport JWT
- Shared: Domain types and constants package

## Quick Start
1. Copy `.env.example` to `.env`
2. Start infra: `docker compose up -d postgres redis`
3. Install deps: `npm install`
4. Run Prisma migrate: `npm run prisma:migrate --workspace apps/api`
5. Start apps: `npm run dev`

## Monorepo Layout
- `apps/web`: Next.js app
- `apps/api`: Express API
- `packages/shared`: Shared types and constants
- `docs`: Deployment, testing, and security notes

## Current Scope
This baseline includes core domain modules, API routes, frontend app shell, and operational scaffolding. It is structured for multi-developer parallel delivery over a 10-week plan.