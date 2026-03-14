# MTY Online Shop

Production-oriented monorepo scaffold for an adult retail ecommerce platform with local delivery operations.

## Current Milestone
Phase 1 is complete in this repository:
- monorepo skeleton
- architecture docs
- stubbed domain modules and app boundaries
- Prisma schema draft with required entities
- Docker + CI scaffolding

## Monorepo Layout
- `apps/web` - customer storefront (Next.js)
- `apps/admin` - staff/admin dashboard (Next.js)
- `apps/api` - backend API (NestJS)
- `apps/worker` - async job processing (BullMQ)
- `packages/db` - Prisma schema/client wrappers
- `packages/common` - shared domain primitives
- `packages/payments` - provider-abstracted payment ports/adapters
- `packages/orders` - order domain and state machine
- `packages/catalog` - product catalog domain
- `packages/delivery` - delivery zoning and assignment domain
- `packages/notifications` - outbound messaging abstraction
- `packages/ui` - shared UI components

## Next Milestones
1. Database migrations + seed scripts
2. API module implementation in required order
3. Storefront pages and checkout flow
4. Admin dashboard features
5. Automated tests, Docker hardening, CI enforcement

## Security and Compliance Notes
- No secrets are committed.
- Amounts use minor units (`integer`).
- Webhooks are designed for idempotency.
- Payment providers are isolated behind a gateway port.

See architecture docs in `docs/architecture` and roadmap in `docs/roadmap`.
