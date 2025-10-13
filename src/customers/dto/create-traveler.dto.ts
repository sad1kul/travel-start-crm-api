import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateTravelerDto {
  @ApiProperty({ example: 'Nomsa' })
  @IsString()
  @MinLength(2)
  firstName!: string;

  @ApiProperty({ example: 'Mokoena' })
  @IsString()
  @MinLength(2)
  lastName!: string;

  @ApiProperty({ example: '1992-07-22', required: false })
  @IsOptional()
  @IsDateString()
  birthDate?: string;

  @ApiProperty({ example: 'nomsa@example.com', required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: '+27821234567', required: false })
  @IsOptional()
  @IsString()
  phone?: string;
}
