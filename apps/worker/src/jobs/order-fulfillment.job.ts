export type OrderFulfillmentJob = {
  orderId: string;
  paymentId: string;
  createdAt: string;
};

export const ORDER_FULFILLMENT_JOB = 'order-fulfillment';
