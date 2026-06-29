import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Seleccion } from './seleccion.entity';
import { SeleccionesService } from './selecciones.service';
import { SeleccionesController } from './selecciones.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Seleccion])],
  controllers: [SeleccionesController],
  providers: [SeleccionesService],
})
export class SeleccionesModule {}
