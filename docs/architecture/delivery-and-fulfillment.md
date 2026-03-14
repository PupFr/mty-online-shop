# Delivery and Fulfillment Architecture

## Delivery domain
- Zone matching by postal code and/or polygon.
- Fee and eligibility rules (including same-day cutoff).
- Delivery windows and assignment lifecycle.

## Fulfillment flow
1. Verified payment transitions order to paid.
2. Inventory reservation confirmed.
3. Fulfillment job queued in BullMQ.
4. Delivery job assigned to staff/driver.
5. Status transitions: `queued -> assigned -> out_for_delivery -> delivered`.

## Operational requirements
- Discreet packaging flag carried from checkout to fulfillment.
- Proof-of-delivery placeholder stored on job.
- Staff can manually intervene and reassign failed jobs.
