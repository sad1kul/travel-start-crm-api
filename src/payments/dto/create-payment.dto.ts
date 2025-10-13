import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreatePaymentDto {
  @ApiProperty({ example: 'pnr-id' })
  @IsString()
  pnrId!: string;

  @ApiProperty({ example: 4200 })
  @IsNumber()
  @Min(0)
  amount!: number;

  @ApiProperty({ example: 'ZAR' })
  @IsString()
  currency!: string;

  @ApiProperty({ example: 'card' })
  @IsString()
  method!: string;

  @ApiProperty({ example: 'AUTH123', required: false })
  @IsOptional()
  @IsString()
  reference?: string;
}
