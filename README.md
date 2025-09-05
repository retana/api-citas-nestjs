Proyecto Citas API (NestJS)

Resumen
- API REST para gestionar Usuarios, Vehículos y Citas.
- Autenticación con JWT (login y registro).
- Autorización por roles (USER, ADMIN) y ownership.
- Validación con class-validator y documentación con Swagger.
- Postman collection incluida en `postman/CitasAPI.postman_collection.json`.

Requisitos
- Node 18+

Instalación y ejecución
1. Instalar dependencias: `npm install`
2. Variables de entorno: `export JWT_SECRET=dev_secret` (opcional)
3. Modo desarrollo: `npm run start:dev`
4. Swagger UI: `http://localhost:3000/docs`

Notas de datos
- Este proyecto usa almacenamiento en memoria (arrays) para fines didácticos.
- Sustituye fácilmente por una base de datos (e.g., TypeORM/Prisma) manteniendo las interfaces y servicios.

Endpoints principales
- Auth: `POST /auth/register`, `POST /auth/login`
- Users (ADMIN): `GET /users`, `POST /users`, `DELETE /users/:id`
- Users (propietario o ADMIN): `GET /users/:id`, `PATCH /users/:id`
- Vehiculos: CRUD con restricciones por propietario; ADMIN ve todo.
- Citas: CRUD con restricciones por propietario del vehículo; ADMIN ve todo.

Pruebas
- Ejecutar pruebas: `npm test`
- Cobertura: `npm run test:cov` (configurado al 100% global en Jest)

