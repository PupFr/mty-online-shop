import { describe, expect, it } from 'vitest';
import { CheckoutService } from './checkout.service';

describe('CheckoutService', () => {
  it('accepts start payload', () => {
    const service = new CheckoutService();
    const result = service.start({ cartId: 'c1', deliveryAddressId: 'a1', acceptedTerms: true });
    expect(result.accepted).toBe(true);
  });
});
