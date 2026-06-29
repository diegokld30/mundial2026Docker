import { Controller, Get } from '@nestjs/common';
import { SeleccionesService } from './selecciones.service';
import { Seleccion } from './seleccion.entity';

@Controller('selecciones')
export class SeleccionesController {
  constructor(private readonly seleccionesService: SeleccionesService) {}

  @Get()
  findAll(): Promise<Seleccion[]> {
    return this.seleccionesService.findAll();
  }
}
