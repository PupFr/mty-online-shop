export type CreatePaymentIntentDto = {
  orderId: string;
  amountMinor: number;
  currency: string;
};
