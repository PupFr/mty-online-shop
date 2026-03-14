import { Injectable } from '@nestjs/common';
import type { AddCartItemDto } from './cart.dto';

@Injectable()
export class CartService {
  addItem(dto: AddCartItemDto) {
    return {
      module: 'cart',
      accepted: true,
      dto,
      todo: 'Implement persistent cart storage and inventory checks.'
    };
  }
}
