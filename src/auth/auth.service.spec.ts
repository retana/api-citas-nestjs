import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtModule } from '@nestjs/jwt';

describe('AuthService', () => {
  let auth: AuthService;
  let users: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        JwtModule.register({ secret: 'test', signOptions: { expiresIn: '1h' } }),
      ],
      providers: [AuthService, UsersService],
    }).compile();
    auth = module.get<AuthService>(AuthService);
    users = module.get<UsersService>(UsersService);
  });

  it('logs in with valid credentials', async () => {
    await users.create({ nombre: 'N', username: 'u', password: 'secret12', rol: 'USER' });
    const res = await auth.login({ username: 'u', password: 'secret12' });
    expect(res.access_token).toBeDefined();
  });

  it('rejects invalid credentials', async () => {
    await users.create({ nombre: 'N', username: 'u', password: 'secret12', rol: 'USER' });
    await expect(auth.login({ username: 'u', password: 'bad' })).rejects.toBeDefined();
  });
});

