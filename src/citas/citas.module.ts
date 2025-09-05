import { Module } from '@nestjs/common';
import { CitasController } from './citas.controller';
import { CitasService } from './citas.service';
import { VehiculosModule } from '../vehiculos/vehiculos.module';

@Module({
  imports: [VehiculosModule],
  controllers: [CitasController],
  providers: [CitasService],
})
export class CitasModule {}

