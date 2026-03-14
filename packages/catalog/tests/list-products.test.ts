import { describe, expect, it } from 'vitest';
import { ListProductsUseCase } from '../src/application/list-products.use-case';

describe('ListProductsUseCase', () => {
  it('returns array placeholder', async () => {
    const useCase = new ListProductsUseCase();
    const result = await useCase.execute();
    expect(Array.isArray(result)).toBe(true);
  });
});
