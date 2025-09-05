import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { Vehiculo } from './entities/vehiculo.entity';

@Injectable()
export class VehiculosService {
  private data: Vehiculo[] = [];
  private idSeq = 1;

  create(dto: CreateVehiculoDto): Vehiculo {
    const v: Vehiculo = { id: this.idSeq++, ...dto };
    this.data.push(v);
    return v;
  }

  findAll(forUserId?: number): Vehiculo[] {
    if (forUserId) return this.data.filter((v) => v.usuarioId === forUserId);
    return [...this.data];
  }

  findOne(id: number): Vehiculo {
    const v = this.data.find((x) => x.id === id);
    if (!v) throw new NotFoundException('Vehículo no encontrado');
    return v;
  }

  update(id: number, dto: UpdateVehiculoDto): Vehiculo {
    const v = this.findOne(id);
    Object.assign(v, dto);
    return v;
  }

  remove(id: number): void {
    const idx = this.data.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Vehículo no encontrado');
    this.data.splice(idx, 1);
  }
}

