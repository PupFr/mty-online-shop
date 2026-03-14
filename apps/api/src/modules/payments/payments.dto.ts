import { IsOptional, IsString } from 'class-validator';

export class PaymentWebhookDto {
  @IsString()
  provider!: string;

  @IsOptional()
  @IsString()
  eventId?: string;
}
