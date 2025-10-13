import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class BookingPriceDto {
  @ApiProperty({ example: 'itinerary-123' })
  @IsString()
  itineraryId!: string;
}
