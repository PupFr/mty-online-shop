import { describe, expect, it } from 'vitest';
import { canTransitionOrderState } from '../src/domain/order-state-machine';

describe('order state machine', () => {
  it('allows awaiting_payment -> paid', () => {
    expect(canTransitionOrderState('awaiting_payment', 'paid')).toBe(true);
  });

  it('rejects delivered -> paid', () => {
    expect(canTransitionOrderState('delivered', 'paid')).toBe(false);
  });
});
