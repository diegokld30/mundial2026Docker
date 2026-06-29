import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { Seleccion } from './selecciones/seleccion.entity';
import { Jugador } from './jugadores/jugador.entity';
import { SeleccionesModule } from './selecciones/selecciones.module';
import { JugadoresModule } from './jugadores/jugadores.module';

@Module({
  imports: [
    // Sirve el frontend estatico (carpeta public) en la raiz "/"
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    // Conexion a PostgreSQL leyendo variables de entorno inyectadas por Docker.
    // synchronize:false -> el esquema lo define db/init.sql, no TypeORM.
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER || 'mundial',
      password: process.env.DB_PASSWORD || 'mundial2026',
      database: process.env.DB_NAME || 'mundial2026',
      entities: [Seleccion, Jugador],
      synchronize: false,
      retryAttempts: 10,
      retryDelay: 3000,
    }),
    SeleccionesModule,
    JugadoresModule,
  ],
})
export class AppModule {}
