import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class InvoicePdfDto {
  @ApiProperty({ example: '/uploads/invoices/INV-001.pdf' })
  @IsString()
  path!: string;
}
