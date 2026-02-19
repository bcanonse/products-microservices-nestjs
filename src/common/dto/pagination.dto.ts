import { ApiPropertyOptional } from '@nestjs/swagger';

import { Type } from 'class-transformer';
import { IsOptional, IsPositive } from 'class-validator';

export class PaginationDto {
  @ApiPropertyOptional({
    description: 'The page number to retrieve',
    example: 1,
  })
  @IsPositive({ message: 'Page number must be a positive integer' })
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'The number of items to retrieve per page',
    example: 10,
  })
  @IsPositive({ message: 'Limit must be a positive integer' })
  @IsOptional()
  @Type(() => Number)
  limit?: number = 10;

  get skip(): number {
    if (!this.page || !this.limit) return 0;
    return (this.page - 1) * this.limit;
  }
}
