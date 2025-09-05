import { Test, TestingModule } from '@nestjs/testing';
import { VehiculosController } from './vehiculos.controller';
import { VehiculosService } from './vehiculos.service';

describe('VehiculosController', () => {
  let controller: VehiculosController;
  let service: VehiculosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VehiculosController],
      providers: [VehiculosService],
    }).compile();

    controller = module.get<VehiculosController>(VehiculosController);
    service = module.get<VehiculosService>(VehiculosService);
  });

  it('enforces ownership on create and read', () => {
    // unauthorized create
    const unauth = controller.create(
      { marca: 'T', modelo: 'C', placa: 'P', tipo: 'S', usuarioId: 2 },
      { user: { id: 1, rol: 'USER' } },
    );
    expect(unauth).toEqual({ message: 'No autorizado' });

    // authorized create
    const v = controller.create(
      { marca: 'T', modelo: 'C', placa: 'P', tipo: 'S', usuarioId: 1 },
      { user: { id: 1, rol: 'USER' } },
    ) as any;
    const listMine = controller.findAll({ user: { id: 1, rol: 'USER' } });
    expect((listMine as any[]).length).toBe(1);
    const otherView = controller.findOne(v.id, { user: { id: 2, rol: 'USER' } });
    expect(otherView).toEqual({ message: 'No autorizado' });
  });

  it('ADMIN can list all', () => {
    service.create({ marca: 'T', modelo: 'C', placa: 'P', tipo: 'S', usuarioId: 2 });
    const all = controller.findAll({ user: { id: 99, rol: 'ADMIN' } });
    expect((all as any[]).length).toBe(1);
  });
});

