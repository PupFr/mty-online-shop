import { describe, expect, it } from 'vitest';
import { PaymentsService } from './payments.service';

describe('PaymentsService', () => {
  it('accepts webhook payload', () => {
    const service = new PaymentsService();
    const result = service.handleWebhook({ provider: 'mercado-pago', eventId: 'evt_1' });
    expect(result.accepted).toBe(true);
  });
});
