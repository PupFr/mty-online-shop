import { IsEmail, IsString } from 'class-validator';

export class OrderLookupDto {
  @IsString()
  confirmationCode!: string;

  @IsEmail()
  email!: string;
}
