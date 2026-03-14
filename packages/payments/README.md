# @mty/payments

Payment abstraction package.

## Scope
- `PaymentGateway` interface/port
- Mercado Pago implementation (primary)
- Stripe implementation (optional/fallback)
- webhook handling contracts

## Rules
- Keep provider SDK logic isolated from order domain logic
- Require signature verification and idempotent webhook processing
