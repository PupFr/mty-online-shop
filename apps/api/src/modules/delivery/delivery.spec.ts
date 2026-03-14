import { describe, expect, it } from 'vitest';
import { DeliveryService } from './delivery.service';

describe('DeliveryService', () => {
  it('returns quote placeholder', () => {
    const service = new DeliveryService();
    expect(service.quote({ postalCode: '64000', city: 'Monterrey' }).module).toBe('delivery');
  });
});
