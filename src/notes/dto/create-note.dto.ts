import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class CreateNoteDto {
  @ApiProperty({ example: 'PNR' })
  @IsString()
  entityType!: string;

  @ApiProperty({ example: 'pnr-id' })
  @IsString()
  entityId!: string;

  @ApiProperty({ example: 'Customer prefers window seat' })
  @IsString()
  @MinLength(3)
  body!: string;
}
