import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Jugador } from './jugador.entity';
import { CreateJugadorDto } from './dto/create-jugador.dto';

@Injectable()
export class JugadoresService {
  constructor(
    @InjectRepository(Jugador)
    private readonly jugadorRepo: Repository<Jugador>,
  ) {}

  /** Lista todos los jugadores con su seleccion (JOIN sobre la FK). */
  findAll(): Promise<Jugador[]> {
    return this.jugadorRepo.find({
      relations: { seleccion: true },
      order: { id: 'DESC' },
    });
  }

  create(dto: CreateJugadorDto): Promise<Jugador> {
    const jugador = this.jugadorRepo.create({
      nombre: dto.nombre,
      dorsal: dto.dorsal,
      posicion: dto.posicion,
      fechaNacimiento: dto.fechaNacimiento,
      alturaM: dto.alturaM.toFixed(2),
      esCapitan: dto.esCapitan,
      seleccionId: dto.seleccionId,
    });
    return this.jugadorRepo.save(jugador);
  }

  /** Conteo rapido para mostrar el total persistido en la UI. */
  count(): Promise<number> {
    return this.jugadorRepo.count();
  }
}
