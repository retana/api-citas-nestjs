import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString } from 'class-validator';

export class CreateVehiculoDto {
  @ApiProperty()
  @IsString()
  marca: string;

  @ApiProperty()
  @IsString()
  modelo: string;

  @ApiProperty()
  @IsString()
  placa: string;

  @ApiProperty()
  @IsString()
  tipo: string;

  @ApiProperty()
  @IsInt()
  usuarioId: number;
}

