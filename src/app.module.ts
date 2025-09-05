import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { VehiculosModule } from './vehiculos/vehiculos.module';
import { CitasModule } from './citas/citas.module';

@Module({
  imports: [UsersModule, AuthModule, VehiculosModule, CitasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
