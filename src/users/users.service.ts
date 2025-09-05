import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Usuario } from './entities/usuario.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  private users: Usuario[] = [];
  private idSeq = 1;

  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  async create(dto: CreateUserDto): Promise<Usuario> {
    const user: Usuario = {
      id: this.idSeq++,
      nombre: dto.nombre,
      username: dto.username,
      password: await this.hashPassword(dto.password),
      rol: dto.rol ?? 'USER',
    };
    this.users.push(user);
    return user;
  }

  async findAll(): Promise<Omit<Usuario, 'password'>[]> {
    return this.users.map(({ password, ...rest }) => rest);
  }

  async findOne(id: number): Promise<Usuario> {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  async findByUsername(username: string): Promise<Usuario | undefined> {
    return this.users.find((u) => u.username === username);
  }

  async update(id: number, dto: UpdateUserDto): Promise<Omit<Usuario, 'password'>> {
    const user = await this.findOne(id);
    if (dto.nombre !== undefined) user.nombre = dto.nombre;
    if (dto.username !== undefined) user.username = dto.username;
    if (dto.password !== undefined) user.password = await this.hashPassword(dto.password);
    if (dto.rol !== undefined) user.rol = dto.rol;
    const { password, ...rest } = user;
    return rest;
  }

  async remove(id: number): Promise<void> {
    const idx = this.users.findIndex((u) => u.id === id);
    if (idx === -1) throw new NotFoundException('Usuario no encontrado');
    this.users.splice(idx, 1);
  }
}

