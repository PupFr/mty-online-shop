import { IsString } from 'class-validator';

export class DeliveryQuoteDto {
  @IsString()
  postalCode!: string;

  @IsString()
  city!: string;
}
