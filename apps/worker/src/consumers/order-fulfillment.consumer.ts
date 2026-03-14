import type { OrderFulfillmentJob } from '../jobs/order-fulfillment.job';

export async function consumeOrderFulfillment(job: OrderFulfillmentJob): Promise<void> {
  void job;
  // TODO(phase-3/4): implement reservation checks, fulfillment routing, and delivery queue enqueue.
}
