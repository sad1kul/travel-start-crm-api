import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'agent@travelcrm.test' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'agent123' })
  @IsString()
  @MinLength(6)
  password!: string;
}
