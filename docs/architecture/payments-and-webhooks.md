# Payments and Webhooks Architecture

## Provider strategy
- Primary provider: Mercado Pago.
- Optional fallback: Stripe (feature-flagged and approval-based).
- Domain logic calls `PaymentGateway` interface only.

## Webhook correctness
- Verify provider signatures before processing.
- Persist raw payload and metadata for audit.
- Enforce idempotency via unique `eventKey` in `WebhookEvent` table.
- Apply order/payment transitions only after verified webhook or verified provider query.

## Core contracts
- `createCheckoutSession()`
- `getPaymentStatus()`
- `handleWebhook()`
- `refundPayment()`

## Risk controls
- reject duplicate webhook events
- maintain immutable audit trail for webhook payloads
- manual review queue for suspicious patterns
