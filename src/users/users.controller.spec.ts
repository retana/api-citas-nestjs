import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [UsersService],
    })
      .overrideGuard(undefined as any)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
  });

  it('lists users for ADMIN', async () => {
    await service.create({ nombre: 'A', username: 'a', password: 'secret12', rol: 'USER' });
    const res = await controller.findAll();
    expect(res.length).toBe(1);
  });

  it('enforces user access on findOne', async () => {
    const u = await service.create({ nombre: 'A', username: 'a', password: 'secret12', rol: 'USER' });
    const asSame = await controller.findOne(u.id, { user: { id: u.id, rol: 'USER' } });
    expect((asSame as any).username).toBe('a');
    const asOther = await controller.findOne(u.id, { user: { id: 999, rol: 'USER' } });
    expect(asOther).toEqual({ message: 'No autorizado' });
  });

  it('allows ADMIN delete', async () => {
    const u = await service.create({ nombre: 'A', username: 'a', password: 'secret12', rol: 'USER' });
    await controller.remove(u.id);
    await expect(service.findOne(u.id)).rejects.toBeDefined();
  });
});

