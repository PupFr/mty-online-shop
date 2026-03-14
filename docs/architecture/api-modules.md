# API Module Architecture

## Module sequence
Implementation order follows business dependency:
1. catalog
2. cart
3. checkout
4. payments
5. orders
6. delivery
7. admin-auth

## Design rules
- Controllers: transport only (validate DTO, call use-case, map response).
- Services/use-cases: business logic and policy enforcement.
- Domain types: explicit state models and invariants.
- Repositories: abstractions over Prisma access for core domains.

## Cross-cutting concerns
- OpenAPI docs at `/docs`
- request validation via `class-validator`
- rate limiting on public endpoints
- centralized error filter and structured logs
