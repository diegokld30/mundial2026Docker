import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Jugador } from './jugador.entity';
import { JugadoresService } from './jugadores.service';
import { JugadoresController } from './jugadores.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Jugador])],
  controllers: [JugadoresController],
  providers: [JugadoresService],
})
export class JugadoresModule {}
