import { describe, expect, it } from 'vitest';
import { CartService } from './cart.service';

describe('CartService', () => {
  it('accepts add item payload', () => {
    const service = new CartService();
    const result = service.addItem({ cartId: 'c1', variantId: 'v1', quantity: 1 });
    expect(result.accepted).toBe(true);
  });
});
