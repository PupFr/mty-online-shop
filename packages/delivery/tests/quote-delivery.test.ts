import { describe, expect, it } from 'vitest';
import { QuoteDeliveryUseCase } from '../src/application/quote-delivery.use-case';

describe('QuoteDeliveryUseCase', () => {
  it('returns placeholder quote result', async () => {
    const useCase = new QuoteDeliveryUseCase();
    const result = await useCase.execute({ postalCode: '64000', city: 'Monterrey' });
    expect(result.eligible).toBe(false);
  });
});
