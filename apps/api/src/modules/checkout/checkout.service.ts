import { Injectable } from '@nestjs/common';
import type { StartCheckoutDto } from './checkout.dto';

@Injectable()
export class CheckoutService {
  start(dto: StartCheckoutDto) {
    return {
      module: 'checkout',
      accepted: true,
      dto,
      todo: 'Validate pricing server-side, enforce terms acceptance, and create pending payment intent.'
    };
  }
}
