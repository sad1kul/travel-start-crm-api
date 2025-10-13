import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString } from 'class-validator';

export class BookingSearchDto {
  @ApiProperty({ example: 'JNB' })
  @IsString()
  origin!: string;

  @ApiProperty({ example: 'CPT' })
  @IsString()
  destination!: string;

  @ApiProperty({ example: '2025-05-01T09:00:00+02:00' })
  @IsDateString()
  departAt!: string;

  @ApiProperty({ example: '2025-05-05T15:00:00+02:00', required: false })
  @IsOptional()
  @IsDateString()
  returnAt?: string;
}
