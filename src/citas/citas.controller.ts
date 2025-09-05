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
import { RolesGuard } from '../common/guards/roles.guard';
import { CitasService } from './citas.service';
import { CreateCitaDto } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { VehiculosService } from '../vehiculos/vehiculos.service';

@ApiTags('citas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('citas')
export class CitasController {
  constructor(
    private readonly citasService: CitasService,
    private readonly vehiculosService: VehiculosService,
  ) {}

  @Post()
  create(@Body() dto: CreateCitaDto, @Request() req: any) {
    const me = req.user;
    const v = this.vehiculosService.findOne(dto.vehiculoId);
    if (me.rol !== 'ADMIN' && v.usuarioId !== me.id) return { message: 'No autorizado' };
    return this.citasService.create(dto);
  }

  @Get()
  findAll(@Request() req: any) {
    const me = req.user;
    if (me.rol === 'ADMIN') return this.citasService.findAll();
    const myVehiculos = this.vehiculosService.findAll(me.id).map((v) => v.id);
    return this.citasService.findAll({ vehiculoIds: myVehiculos });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    const me = req.user;
    const c = this.citasService.findOne(id);
    const v = this.vehiculosService.findOne(c.vehiculoId);
    if (me.rol !== 'ADMIN' && v.usuarioId !== me.id) return { message: 'No autorizado' };
    return c;
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCitaDto,
    @Request() req: any,
  ) {
    const me = req.user;
    const c = this.citasService.findOne(id);
    const v = this.vehiculosService.findOne(c.vehiculoId);
    if (me.rol !== 'ADMIN' && v.usuarioId !== me.id) return { message: 'No autorizado' };
    if (dto.vehiculoId) {
      const nv = this.vehiculosService.findOne(dto.vehiculoId);
      if (me.rol !== 'ADMIN' && nv.usuarioId !== me.id) return { message: 'No autorizado' };
    }
    return this.citasService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    const me = req.user;
    const c = this.citasService.findOne(id);
    const v = this.vehiculosService.findOne(c.vehiculoId);
    if (me.rol !== 'ADMIN' && v.usuarioId !== me.id) return { message: 'No autorizado' };
    return this.citasService.remove(id);
  }
}

