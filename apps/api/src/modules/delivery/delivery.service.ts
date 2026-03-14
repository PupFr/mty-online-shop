import { Injectable } from '@nestjs/common';
import type { DeliveryQuoteDto } from './delivery.dto';

@Injectable()
export class DeliveryService {
  quote(dto: DeliveryQuoteDto) {
    return {
      module: 'delivery',
      dto,
      todo: 'Implement zone match, same-day eligibility, and delivery window quote.'
    };
  }
}
