import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';

export class PaginationQueryDto {
  @ApiPropertyOptional({ minimum: 0, default: 0 })
  @Transform(({ value }) => (value !== undefined ? parseInt(value, 10) : 0))
  @IsInt()
  @Min(0)
  @IsOptional()
  offset?: number = 0;

  @ApiPropertyOptional({ minimum: 1, default: 25 })
  @Transform(({ value }) => (value !== undefined ? parseInt(value, 10) : 25))
  @IsInt()
  @Min(1)
  @IsOptional()
  limit?: number = 25;
}
