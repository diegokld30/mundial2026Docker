import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Jugador } from '../jugadores/jugador.entity';

@Entity('selecciones')
export class Seleccion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 80 })
  nombre: string;

  @Column({ length: 20 })
  confederacion: string;

  @Column({ name: 'ranking_fifa', type: 'int' })
  rankingFifa: number;

  @Column({ name: 'fecha_clasificacion', type: 'date' })
  fechaClasificacion: string;

  @Column({ name: 'es_anfitrion', type: 'boolean', default: false })
  esAnfitrion: boolean;

  @Column({
    name: 'valor_plantel_musd',
    type: 'numeric',
    precision: 10,
    scale: 2,
  })
  valorPlantelMusd: string;

  @OneToMany(() => Jugador, (jugador) => jugador.seleccion)
  jugadores: Jugador[];
}
