import { Rol } from '../../common/types/role.type';

export class Usuario {
  id: number;
  nombre: string;
  username: string;
  password: string; // hashed
  rol: Rol; // USER | ADMIN
}

