export type CheckoutSessionInput = {
  orderId: string;
  amountMinor: number;
  currency: string;
  returnUrl: string;
};

export type CheckoutSessionResult = {
  provider: string;
  sessionId: string;
  checkoutUrl: string;
};

export type PaymentStatusResult = {
  provider: string;
  status: 'pending' | 'authorized' | 'paid' | 'failed' | 'refunded';
  providerReference?: string;
};

export type WebhookHandleResult = {
  accepted: boolean;
  eventKey: string;
};

export interface PaymentGateway {
  readonly provider: 'mercado-pago' | 'stripe';
  createCheckoutSession(input: CheckoutSessionInput): Promise<CheckoutSessionResult>;
  getPaymentStatus(reference: string): Promise<PaymentStatusResult>;
  handleWebhook(rawBody: string, signature: string | undefined): Promise<WebhookHandleResult>;
  refundPayment(reference: string, amountMinor?: number): Promise<{ success: boolean }>;
}
