import { IsInt, IsString, Min } from 'class-validator';

export class AddCartItemDto {
  @IsString()
  cartId!: string;

  @IsString()
  variantId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;
}
