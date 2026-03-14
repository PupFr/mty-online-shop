import { IsBoolean, IsString } from 'class-validator';

export class StartCheckoutDto {
  @IsString()
  cartId!: string;

  @IsString()
  deliveryAddressId!: string;

  @IsBoolean()
  acceptedTerms!: boolean;
}
