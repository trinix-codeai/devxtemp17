# Testing Strategy

## Unit
- API: service and validation units (Vitest)
- Web: utility/slice/form logic units (Vitest)

## Integration
- API endpoint coverage via Supertest
- Prisma data-layer integration in isolated test DB

## E2E
- Playwright scenarios:
  - registration/login
  - trip creation
  - connection accept
  - messaging
  - safety check-in
  - dining event join

## Performance
- k6 load profiles for 100, 1000, and stress ramps

## Quality Gates
- Unit + integration pass
- Build pass for all workspaces
- Coverage target >85% overall