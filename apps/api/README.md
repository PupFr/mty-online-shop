# @mty/api

NestJS backend API for storefront, admin, payment webhooks, and delivery orchestration.

## Module implementation order
1. catalog
2. cart
3. checkout
4. payments
5. orders
6. delivery
7. admin-auth

## Architectural constraints
- Controllers stay thin.
- Use-cases enforce business rules.
- Payment provider logic remains behind ports/interfaces.
- Webhooks are idempotent and raw payloads are retained for audit.
