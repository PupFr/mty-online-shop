import { describe, expect, it } from 'vitest';
import { CatalogService } from './catalog.service';

describe('CatalogService', () => {
  it('returns health metadata', () => {
    const service = new CatalogService();
    expect(service.health().module).toBe('catalog');
  });
});
