import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateCustomerDto {
  @ApiProperty({ example: 'Umbrella Holdings' })
  @IsString()
  @MinLength(2)
  name!: string;

  @ApiProperty({ example: 'travel@umbrella.example', required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: '+27115550000', required: false })
  @IsOptional()
  @IsString()
  phone?: string;
}
