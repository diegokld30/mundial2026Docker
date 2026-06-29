import { Body, Controller, Get, Post } from '@nestjs/common';
import { JugadoresService } from './jugadores.service';
import { CreateJugadorDto } from './dto/create-jugador.dto';
import { Jugador } from './jugador.entity';

@Controller('jugadores')
export class JugadoresController {
  constructor(private readonly jugadoresService: JugadoresService) {}

  @Get()
  findAll(): Promise<Jugador[]> {
    return this.jugadoresService.findAll();
  }

  @Get('count')
  async count(): Promise<{ total: number }> {
    return { total: await this.jugadoresService.count() };
  }

  @Post()
  create(@Body() dto: CreateJugadorDto): Promise<Jugador> {
    return this.jugadoresService.create(dto);
  }
}
