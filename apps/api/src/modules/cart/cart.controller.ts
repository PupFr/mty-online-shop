import { Body, Controller, Post } from '@nestjs/common';
import { CartService } from './cart.service';
import { AddCartItemDto } from './cart.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post('items')
  addItem(@Body() dto: AddCartItemDto) {
    return this.cartService.addItem(dto);
  }
}
