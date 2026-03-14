# Architecture Overview

## Purpose
MTY Online Shop is a modular ecommerce platform for adult-product retail with local delivery operations and staff-managed fulfillment.

## Principles
- Domain-driven modules with clear boundaries.
- Provider abstraction for payments and notifications.
- Idempotent webhook handling with raw audit storage.
- Explicit, validated state transitions for operational workflows.
- Maintainable monorepo with shared typed packages.

## Runtime Components
- `apps/web`: customer storefront.
- `apps/admin`: staff dashboard.
- `apps/api`: HTTP API and webhook endpoints.
- `apps/worker`: async job processing via BullMQ.
- PostgreSQL for system of record.
- Redis for queue transport and ephemeral workflow state.

## Phase-1 Scope
This milestone provides scaffolded boundaries and TODO markers, not final feature completeness.
