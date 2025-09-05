import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString } from 'class-validator';

export class CreateCitaDto {
  @ApiProperty()
  @IsString()
  fecha: string;

  @ApiProperty()
  @IsString()
  hora: string;

  @ApiProperty()
  @IsString()
  comentario: string;

  @ApiProperty()
  @IsString()
  motivo: string;

  @ApiProperty()
  @IsString()
  taller: string;

  @ApiProperty()
  @IsString()
  estado: string;

  @ApiProperty()
  @IsInt()
  vehiculoId: number;
}

