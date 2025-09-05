import { Test, TestingModule } from '@nestjs/testing';
import { CitasController } from './citas.controller';
import { CitasService } from './citas.service';
import { VehiculosService } from '../vehiculos/vehiculos.service';

describe('CitasController', () => {
  let controller: CitasController;
  let citas: CitasService;
  let vehiculos: VehiculosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CitasController],
      providers: [CitasService, VehiculosService],
    }).compile();

    controller = module.get<CitasController>(CitasController);
    citas = module.get<CitasService>(CitasService);
    vehiculos = module.get<VehiculosService>(VehiculosService);
  });

  it('enforces ownership rules', () => {
    const vMine = vehiculos.create({ marca: 'T', modelo: 'C', placa: 'P', tipo: 'S', usuarioId: 1 });
    const vOther = vehiculos.create({ marca: 'T', modelo: 'C', placa: 'Q', tipo: 'S', usuarioId: 2 });

    const unauthCreate = controller.create(
      { fecha: 'f', hora: 'h', comentario: 'c', motivo: 'm', taller: 't', estado: 'e', vehiculoId: vOther.id },
      { user: { id: 1, rol: 'USER' } },
    );
    expect(unauthCreate).toEqual({ message: 'No autorizado' });

    const c = controller.create(
      { fecha: 'f', hora: 'h', comentario: 'c', motivo: 'm', taller: 't', estado: 'e', vehiculoId: vMine.id },
      { user: { id: 1, rol: 'USER' } },
    ) as any;

    const mine = controller.findAll({ user: { id: 1, rol: 'USER' } }) as any[];
    expect(mine.length).toBe(1);
    const other = controller.findOne(c.id, { user: { id: 2, rol: 'USER' } });
    expect(other).toEqual({ message: 'No autorizado' });

    const adminAll = controller.findAll({ user: { id: 9, rol: 'ADMIN' } }) as any[];
    expect(adminAll.length).toBe(1);

    const updated = controller.update(c.id, { estado: 'X' }, { user: { id: 1, rol: 'USER' } }) as any;
    expect(updated.estado).toBe('X');

    controller.remove(c.id, { user: { id: 1, rol: 'USER' } });
    expect(() => citas.findOne(c.id)).toThrow();
  });
});

