import { CitasService } from './citas.service';

describe('CitasService', () => {
  let service: CitasService;

  beforeEach(() => {
    service = new CitasService();
  });

  it('CRUD works', () => {
    const c = service.create({ fecha: '2025-01-01', hora: '10:00', comentario: 'ok', motivo: 'rev', taller: 'A', estado: 'NUEVA', vehiculoId: 1 });
    expect(c.id).toBeDefined();
    expect(service.findAll().length).toBe(1);
    const got = service.findOne(c.id);
    expect(got.motivo).toBe('rev');
    const upd = service.update(c.id, { estado: 'CANCELADA' });
    expect(upd.estado).toBe('CANCELADA');
    service.remove(c.id);
    expect(() => service.findOne(c.id)).toThrow();
  });
});

