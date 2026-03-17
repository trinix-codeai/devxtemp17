# Deployment Guide

## Environments
- Development: `dev.solonotalone.com`
- Staging: `staging.solonotalone.com`
- Production: `solonotalone.com`

## Recommended Hosting
- Web: Vercel Enterprise
- API: AWS ECS Fargate
- DB: AWS RDS PostgreSQL 16
- Cache: AWS ElastiCache Redis
- Storage/CDN: S3 + CloudFront

## Deployment Pipeline
1. Run lint, type-check, tests
2. Build `packages/shared`, `apps/api`, `apps/web`
3. Run Prisma migrations (`apps/api/prisma`)
4. Deploy API
5. Deploy Web
6. Execute smoke tests (`/health`, auth, trips list)

## Rollback
- Keep previous ECS task definition active
- Roll back frontend to previous Vercel deployment
- Use RDS point-in-time recovery for severe data incidents