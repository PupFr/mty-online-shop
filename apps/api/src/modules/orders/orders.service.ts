import { Injectable } from '@nestjs/common';

@Injectable()
export class OrdersService {
  lookupByConfirmationCode(confirmationCode: string) {
    return {
      module: 'orders',
      confirmationCode,
      todo: 'Require contact verification and enforce order state-machine transitions.'
    };
  }
}
