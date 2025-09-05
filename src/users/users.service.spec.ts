import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(() => {
    service = new UsersService();
  });

  it('creates and finds users', async () => {
    const u = await service.create({ nombre: 'Juan', username: 'juan', password: 'secret12', rol: 'USER' });
    expect(u.id).toBeDefined();
    const all = await service.findAll();
    expect(all.length).toBe(1);
    const found = await service.findOne(u.id);
    expect(found.username).toBe('juan');
    expect(await service.findByUsername('juan')).toBeDefined();
  });

  it('updates and removes user', async () => {
    const u = await service.create({ nombre: 'Ana', username: 'ana', password: 'secret12', rol: 'ADMIN' });
    const upd = await service.update(u.id, { nombre: 'Ana G' });
    expect(upd.nombre).toBe('Ana G');
    await service.remove(u.id);
    await expect(service.findOne(u.id)).rejects.toBeDefined();
  });

  it('compares password correctly', async () => {
    const pass = 'myPass123';
    const hash = await service.hashPassword(pass);
    expect(await service.comparePassword(pass, hash)).toBe(true);
    expect(await service.comparePassword('wrong', hash)).toBe(false);
  });
});

