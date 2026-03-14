import { describe, expect, it } from 'vitest';
import { PaymentRouter } from '../src/application/payment-router';
import type { PaymentGateway } from '../src/domain/payment-gateway';

function makeGateway(provider: 'mercado-pago' | 'stripe'): PaymentGateway {
  return {
    provider,
    createCheckoutSession: async () => ({ provider, sessionId: 's', checkoutUrl: 'https://example.com' }),
    getPaymentStatus: async () => ({ provider, status: 'pending' }),
    handleWebhook: async () => ({ accepted: true, eventKey: 'e' }),
    refundPayment: async () => ({ success: true })
  };
}

describe('PaymentRouter', () => {
  it('selects Mercado Pago as primary', () => {
    const router = new PaymentRouter([makeGateway('stripe'), makeGateway('mercado-pago')]);
    expect(router.selectPrimaryGateway().provider).toBe('mercado-pago');
  });
});
