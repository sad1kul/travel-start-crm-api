import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString } from 'class-validator';

export class DateChangeOptionsDto {
  @ApiProperty({ example: 'JNB' })
  @IsString()
  origin!: string;

  @ApiProperty({ example: 'CPT' })
  @IsString()
  destination!: string;

  @ApiProperty({ example: '2025-06-01T09:00:00+02:00' })
  @IsDateString()
  departAt!: string;

  @ApiProperty({ example: '2025-06-05T14:00:00+02:00', required: false })
  @IsOptional()
  @IsDateString()
  returnAt?: string;
}

export class DateChangeConfirmDto {
  @ApiProperty({ example: 'itinerary-123' })
  @IsString()
  itineraryId!: string;

  @ApiProperty({ example: 'card' })
  @IsString()
  paymentMethod!: string;
}
