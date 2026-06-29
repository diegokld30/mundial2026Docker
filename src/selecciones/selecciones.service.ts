import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seleccion } from './seleccion.entity';

@Injectable()
export class SeleccionesService {
  constructor(
    @InjectRepository(Seleccion)
    private readonly seleccionRepo: Repository<Seleccion>,
  ) {}

  findAll(): Promise<Seleccion[]> {
    return this.seleccionRepo.find({ order: { rankingFifa: 'ASC' } });
  }
}
