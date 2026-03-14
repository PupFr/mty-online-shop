import type {
  CheckoutSessionInput,
  CheckoutSessionResult,
  PaymentGateway,
  PaymentStatusResult,
  WebhookHandleResult
} from '../domain/payment-gateway';

export class StripeGateway implements PaymentGateway {
  readonly provider = 'stripe' as const;

  async createCheckoutSession(input: CheckoutSessionInput): Promise<CheckoutSessionResult> {
    void input;
    return {
      provider: this.provider,
      sessionId: 'todo-stripe-session',
      checkoutUrl: 'https://todo.stripe/checkout'
    };
  }

  async getPaymentStatus(reference: string): Promise<PaymentStatusResult> {
    void reference;
    return { provider: this.provider, status: 'pending' };
  }

  async handleWebhook(rawBody: string, signature: string | undefined): Promise<WebhookHandleResult> {
    void rawBody;
    void signature;
    return { accepted: true, eventKey: 'todo-stripe-event-key' };
  }

  async refundPayment(reference: string, amountMinor?: number): Promise<{ success: boolean }> {
    void reference;
    void amountMinor;
    return { success: false };
  }
}
