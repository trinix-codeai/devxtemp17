# Architecture Notes

## Monorepo
- `apps/web`: Next.js App Router client
- `apps/api`: Express modular monolith
- `packages/shared`: shared contracts and constants

## API Modules
- auth
- users
- trips
- connections
- messages
- safety
- dining
- reviews
- notifications
- webhooks

## Data Layer
- Prisma models mirror core domain from product brief
- PostgreSQL target runtime database
- Redis client configured for cache/session/real-time extension

## Real-time
- Socket.IO channels for presence, messages, safety alerts

## Security Defaults
- Helmet + CORS + rate limiting + JWT auth + Zod validation