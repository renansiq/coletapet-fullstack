import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin@coletapet.org' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Admin@2026!' })
  @IsNotEmpty()
  @IsString()
  password: string;
}
