import { Body, Controller, Post } from '@nestjs/common';
import { CheckoutService } from './checkout.service';
import { StartCheckoutDto } from './checkout.dto';

@Controller('checkout')
export class CheckoutController {
  constructor(private readonly checkoutService: CheckoutService) {}

  @Post('start')
  start(@Body() dto: StartCheckoutDto) {
    return this.checkoutService.start(dto);
  }
}
