import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCitaDto } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { Cita } from './entities/cita.entity';

@Injectable()
export class CitasService {
  private data: Cita[] = [];
  private idSeq = 1;

  create(dto: CreateCitaDto): Cita {
    const c: Cita = { id: this.idSeq++, ...dto };
    this.data.push(c);
    return c;
  }

  findAll(filter?: { vehiculoIds?: number[] }): Cita[] {
    if (filter?.vehiculoIds && filter.vehiculoIds.length) {
      return this.data.filter((c) => filter.vehiculoIds!.includes(c.vehiculoId));
    }
    return [...this.data];
  }

  findOne(id: number): Cita {
    const c = this.data.find((x) => x.id === id);
    if (!c) throw new NotFoundException('Cita no encontrada');
    return c;
  }

  update(id: number, dto: UpdateCitaDto): Cita {
    const c = this.findOne(id);
    Object.assign(c, dto);
    return c;
  }

  remove(id: number): void {
    const idx = this.data.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Cita no encontrada');
    this.data.splice(idx, 1);
  }
}

