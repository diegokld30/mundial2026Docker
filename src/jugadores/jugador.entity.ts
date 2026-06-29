import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Seleccion } from '../selecciones/seleccion.entity';

@Entity('jugadores')
export class Jugador {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'smallint' })
  dorsal: number;

  @Column({ length: 30 })
  posicion: string;

  @Column({ name: 'fecha_nacimiento', type: 'date' })
  fechaNacimiento: string;

  @Column({ name: 'altura_m', type: 'numeric', precision: 3, scale: 2 })
  alturaM: string;

  @Column({ name: 'es_capitan', type: 'boolean', default: false })
  esCapitan: boolean;

  @Column({ name: 'seleccion_id', type: 'int' })
  seleccionId: number;

  @ManyToOne(() => Seleccion, (seleccion) => seleccion.jugadores)
  @JoinColumn({ name: 'seleccion_id' })
  seleccion: Seleccion;
}
