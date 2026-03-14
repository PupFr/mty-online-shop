import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class ListCatalogItemsDto {
  @IsOptional()
  @IsString()
  categorySlug?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number;
}
