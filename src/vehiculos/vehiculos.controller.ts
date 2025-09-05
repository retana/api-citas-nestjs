import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { VehiculosService } from './vehiculos.service';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';

@ApiTags('vehiculos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('vehiculos')
export class VehiculosController {
  constructor(private readonly vehiculosService: VehiculosService) {}

  @Post()
  create(@Body() dto: CreateVehiculoDto, @Request() req: any) {
    const me = req.user;
    if (me.rol !== 'ADMIN' && dto.usuarioId !== me.id) {
      return { message: 'No autorizado' };
    }
    return this.vehiculosService.create(dto);
  }

  @Get()
  findAll(@Request() req: any) {
    const me = req.user;
    return this.vehiculosService.findAll(me.rol === 'ADMIN' ? undefined : me.id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    const me = req.user;
    const v = this.vehiculosService.findOne(id);
    if (me.rol !== 'ADMIN' && v.usuarioId !== me.id) return { message: 'No autorizado' };
    return v;
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateVehiculoDto,
    @Request() req: any,
  ) {
    const me = req.user;
    const v = this.vehiculosService.findOne(id);
    if (me.rol !== 'ADMIN' && v.usuarioId !== me.id) return { message: 'No autorizado' };
    if (dto.usuarioId && me.rol !== 'ADMIN' && dto.usuarioId !== me.id) return { message: 'No autorizado' };
    return this.vehiculosService.update(id, dto);
  }

  @Roles('ADMIN')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.vehiculosService.remove(id);
  }
}

