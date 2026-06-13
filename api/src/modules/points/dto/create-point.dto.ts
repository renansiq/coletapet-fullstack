import {
  IsArray, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePointDto {
  @ApiProperty({ example: 'Paróquia Santo Antônio' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'Rua Santo Antônio, 123' })
  @IsNotEmpty()
  @IsString()
  address: string;

  @ApiPropertyOptional({ example: 'Centro' })
  @IsOptional()
  @IsString()
  neighborhood?: string;

  @ApiProperty({ example: 'São Paulo' })
  @IsNotEmpty()
  @IsString()
  city: string;

  @ApiPropertyOptional({ example: '(11) 91234-5678' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    example: {
      segunda: '08:00–12:00 e 14:00–18:00',
      terca: '08:00–12:00 e 14:00–18:00',
      quarta: '08:00–12:00',
      quinta: '08:00–12:00 e 14:00–18:00',
      sexta: '08:00–12:00',
      sabado: '08:00–12:00',
      domingo: 'Após as missas (08:00 e 10:00)',
    },
  })
  @IsObject()
  openingHours: Record<string, string>;

  @ApiProperty({ example: ['ração seca', 'ração úmida', 'coleiras', 'brinquedos'] })
  @IsArray()
  @IsString({ each: true })
  acceptedItems: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  longitude?: number;
}
