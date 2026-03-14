import type { Product } from '../domain/product';

export class ListProductsUseCase {
  async execute(categorySlug?: string): Promise<Product[]> {
    void categorySlug;
    return [];
  }
}
