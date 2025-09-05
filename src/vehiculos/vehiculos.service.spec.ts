import { VehiculosService } from './vehiculos.service';

describe('VehiculosService', () => {
  let service: VehiculosService;

  beforeEach(() => {
    service = new VehiculosService();
  });

  it('CRUD works', () => {
    const v = service.create({ marca: 'Toyota', modelo: 'Yaris', placa: 'ABC123', tipo: 'Sedan', usuarioId: 1 });
    expect(v.id).toBeDefined();
    expect(service.findAll().length).toBe(1);
    expect(service.findAll(2).length).toBe(0);
    const got = service.findOne(v.id);
    expect(got.placa).toBe('ABC123');
    const upd = service.update(v.id, { modelo: 'Corolla' });
    expect(upd.modelo).toBe('Corolla');
    service.remove(v.id);
    expect(() => service.findOne(v.id)).toThrow();
  });
});

