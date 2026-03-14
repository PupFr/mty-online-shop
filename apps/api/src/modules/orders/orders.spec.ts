import { describe, expect, it } from 'vitest';
import { OrdersService } from './orders.service';

describe('OrdersService', () => {
  it('returns lookup placeholder', () => {
    const service = new OrdersService();
    expect(service.lookupByConfirmationCode('ABC123').module).toBe('orders');
  });
});
