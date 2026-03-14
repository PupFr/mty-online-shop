import { Injectable } from '@nestjs/common';

@Injectable()
export class CatalogService {
  health() {
    return {
      module: 'catalog',
      status: 'ok',
      todo: 'Implement category browsing, product listing, PDP retrieval, and inventory-aware visibility.'
    };
  }
}
