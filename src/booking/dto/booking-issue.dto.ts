import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class BookingIssueDto {
  @ApiProperty({ example: 'pnr-id' })
  @IsString()
  pnrId!: string;
}
