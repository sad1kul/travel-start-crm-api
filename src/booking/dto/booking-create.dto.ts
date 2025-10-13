import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsDateString, IsString, ValidateNested } from 'class-validator';

class BookingSegmentDto {
  @ApiProperty({ example: 'JNB' })
  @IsString()
  origin!: string;

  @ApiProperty({ example: 'CPT' })
  @IsString()
  destination!: string;

  @ApiProperty({ example: '2025-05-01T09:00:00+02:00' })
  @IsDateString()
  departAt!: string;

  @ApiProperty({ example: '2025-05-01T11:10:00+02:00' })
  @IsDateString()
  arriveAt!: string;

  @ApiProperty({ example: 'SA' })
  @IsString()
  carrier!: string;

  @ApiProperty({ example: 'SA303' })
  @IsString()
  flightNo!: string;

  @ApiProperty({ example: 'Y' })
  @IsString()
  bookingClass!: string;
}

export class BookingCreateDto {
  @ApiProperty({ example: 'customer-id' })
  @IsString()
  customerId!: string;

  @ApiProperty({ type: [BookingSegmentDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BookingSegmentDto)
  segments!: BookingSegmentDto[];
}
