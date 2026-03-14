# @mty/db

Prisma schema and database access package.

## Scope
- PostgreSQL schema models for ecommerce, payments, and delivery
- migration/seed scripts
- shared Prisma client exports

## Notes
- all monetary fields use integer minor units
- webhook events include unique provider event key for idempotency
