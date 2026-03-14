import type {
  CheckoutSessionInput,
  CheckoutSessionResult,
  PaymentGateway,
  PaymentStatusResult,
  WebhookHandleResult
} from '../domain/payment-gateway';

export class MercadoPagoGateway implements PaymentGateway {
  readonly provider = 'mercado-pago' as const;

  async createCheckoutSession(input: CheckoutSessionInput): Promise<CheckoutSessionResult> {
    void input;
    return {
      provider: this.provider,
      sessionId: 'todo-mercado-session',
      checkoutUrl: 'https://todo.mercadopago/checkout'
    };
  }

  async getPaymentStatus(reference: string): Promise<PaymentStatusResult> {
    void reference;
    return { provider: this.provider, status: 'pending' };
  }

  async handleWebhook(rawBody: string, signature: string | undefined): Promise<WebhookHandleResult> {
    void rawBody;
    void signature;
    return { accepted: true, eventKey: 'todo-mercado-event-key' };
  }

  async refundPayment(reference: string, amountMinor?: number): Promise<{ success: boolean }> {
    void reference;
    void amountMinor;
    return { success: false };
  }
}
