import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString, MinLength } from 'class-validator';
import { Rol } from '../../common/types/role.type';

export class CreateUserDto {
  @ApiProperty()
  @IsString()
  nombre: string;

  @ApiProperty()
  @IsString()
  username: string;

  @ApiProperty()
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ enum: ['USER', 'ADMIN'], default: 'USER' })
  @IsEnum(['USER', 'ADMIN'])
  rol: Rol = 'USER';
}

