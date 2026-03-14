import { Injectable } from '@nestjs/common';
import type { PaymentWebhookDto } from './payments.dto';

@Injectable()
export class PaymentsService {
  handleWebhook(dto: PaymentWebhookDto) {
    return {
      module: 'payments',
      accepted: true,
      dto,
      todo: 'Verify signature, enforce idempotency key, and route verified state transition.'
    };
  }
}
