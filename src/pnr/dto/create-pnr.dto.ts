import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsDateString, IsOptional, IsString, ValidateNested } from 'class-validator';

class SegmentDto {
  @ApiProperty({ example: 'JNB' })
  @IsString()
  origin!: string;

  @ApiProperty({ example: 'CPT' })
  @IsString()
  destination!: string;

  @ApiProperty({ example: '2025-04-01T09:30:00+02:00' })
  @IsDateString()
  departAt!: string;

  @ApiProperty({ example: '2025-04-01T11:45:00+02:00' })
  @IsDateString()
  arriveAt!: string;

  @ApiProperty({ example: 'SA' })
  @IsString()
  carrier!: string;

  @ApiProperty({ example: 'SA317' })
  @IsString()
  flightNo!: string;

  @ApiProperty({ example: 'Y' })
  @IsString()
  bookingClass!: string;
}

export class CreatePnrDto {
  @ApiProperty({ example: 'PNR789' })
  @IsString()
  locator!: string;

  @ApiProperty({ example: 'customer-id' })
  @IsString()
  customerId!: string;

  @ApiProperty({ example: 'active', required: false })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiProperty({ type: [SegmentDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SegmentDto)
  segments!: SegmentDto[];
}

export class IssueTicketDto {
  @ApiProperty({ example: '1612345678903', required: false })
  @IsOptional()
  @IsString()
  ticketNumber?: string;
}
