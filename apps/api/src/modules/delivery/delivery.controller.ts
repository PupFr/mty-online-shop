import { Body, Controller, Post } from '@nestjs/common';
import { DeliveryService } from './delivery.service';
import { DeliveryQuoteDto } from './delivery.dto';

@Controller('delivery')
export class DeliveryController {
  constructor(private readonly deliveryService: DeliveryService) {}

  @Post('quote')
  getQuote(@Body() dto: DeliveryQuoteDto) {
    return this.deliveryService.quote(dto);
  }
}
