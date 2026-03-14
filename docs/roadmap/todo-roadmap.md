# TODO Roadmap

## Backend progression
- [ ] implement repository abstractions per domain
- [ ] wire Prisma repositories into use-cases
- [ ] add webhook idempotency transaction boundary
- [ ] implement order/payment/fulfillment state transition services

## Frontend progression
- [ ] storefront catalog, PDP, cart, checkout, confirmation, lookup
- [ ] admin auth, order board, fulfillment controls, delivery assignment

## Testing progression
- [ ] unit tests for domain services and state machines
- [ ] API integration tests with Supertest
- [ ] E2E checkout/admin flows with Playwright

## Operations progression
- [ ] hardened Docker images and healthchecks
- [ ] CI matrix with lint/typecheck/test/integration
- [ ] deploy environments and secrets management
