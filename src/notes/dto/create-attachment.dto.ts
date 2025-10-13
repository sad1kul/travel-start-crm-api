import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateAttachmentDto {
  @ApiProperty({ example: 'PNR' })
  @IsString()
  entityType!: string;

  @ApiProperty({ example: 'pnr-id' })
  @IsString()
  entityId!: string;
}
