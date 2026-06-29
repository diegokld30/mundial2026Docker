# Mundial 2026 — App contenerizada (NestJS + PostgreSQL)

Actividad Sumativa · Unidad 2 · Contenerización de Aplicaciones de Software.

Aplicación web que registra **selecciones** y **jugadores** del Mundial 2026,
desplegada por completo en **Docker** con dos contenedores y persistencia real.

---

## 1. Cómo ejecutar (3 comandos)
Requisito: Docker Desktop instalado.
```bash
docker compose build
docker compose up -d
# Abre http://localhost:3000
```
Para apagar conservando los datos: `docker compose down`
Para resetear la base de datos: `docker compose down -v`

---

## 2. Arquitectura

```
                 navegador
                    │  http://localhost:3000
                    ▼
        ┌──────────────────────────┐        red interna de Compose
        │  contenedor  mundial_api │  ───────────────────────────┐
        │  NestJS + Express        │   habla con "db" por nombre  │
        │  · sirve el frontend     │                              ▼
        │  · API REST /api/*       │        ┌──────────────────────────┐
        └──────────────────────────┘        │  contenedor  mundial_db  │
                                             │  PostgreSQL 16           │
                                             │  volumen: mundial_data ──┼──► datos persistentes
                                             └──────────────────────────┘
```

- **Dos imágenes**: la de la API se construye con un `Dockerfile` multi-stage
  (etapa *builder* compila TypeScript, etapa *production* queda liviana). La de
  la BD es `postgres:16-alpine` del registry.
- **Red**: Compose crea una red propia; la API encuentra a la BD por el nombre
  de servicio `db`, no por IP.
- **Persistencia**: un **volumen nombrado** (`mundial_data`) guarda los datos de
  Postgres fuera del contenedor. Por eso sobreviven a `docker compose down`.
- **Orden de arranque**: `healthcheck` + `depends_on: service_healthy` evitan el
  clásico error de "la API arranca antes que la BD".

### Mapa de rutas
| Ruta | Qué hace |
|------|----------|
| `GET /` | Frontend: formulario de registro (`index.html`) |
| `GET /datos.html` | Frontend: listado de jugadores guardados (segundo enlace) |
| `GET /api/selecciones` | Lista las selecciones (para el `<select>`) |
| `GET /api/jugadores` | Lista jugadores con su selección (JOIN por la FK) |
| `POST /api/jugadores` | Crea un jugador (valida el DTO) |
| `GET /api/jugadores/count` | Total persistido |

---

## 3. Modelo de datos (relación 1:N)

`selecciones (1) ─── (N) jugadores`

**selecciones** — 7 columnas, tipos variados:
`id` entero · `nombre` cadena · `confederacion` cadena · `ranking_fifa` entero ·
`fecha_clasificacion` fecha · `es_anfitrion` booleano · `valor_plantel_musd` decimal.

**jugadores** — 8 columnas (incluye la FK):
`id` entero · `nombre` cadena · `dorsal` entero · `posicion` cadena ·
`fecha_nacimiento` fecha · `altura_m` decimal · `es_capitan` booleano ·
`seleccion_id` clave foránea → `selecciones(id)`.

El esquema lo define `db/init.sql` (es el **script de la base de datos** que se
entrega). TypeORM corre con `synchronize:false`: no toca el esquema, solo lee y
escribe. Así el SQL es la única fuente de verdad y queda explícito para el video.

> El `init.sql` siembra las **selecciones** para que el formulario tenga
> opciones. Los **jugadores** se ingresan en vivo durante el video (requisito
> "ingresar 15 datos").

---

## 4. Estructura del proyecto
```
mundial2026-docker/
├── docker-compose.yml        # orquesta db + api (volumen, red, healthcheck)
├── Dockerfile                # imagen de la API (multi-stage)
├── .dockerignore
├── db/
│   └── init.sql              # ENTREGABLE: script de la BD (tablas + semilla)
├── public/                   # frontend estático servido por NestJS
│   ├── index.html            # formulario de registro
│   ├── datos.html            # listado (segundo enlace)
│   └── styles.css
├── src/                      # ENTREGABLE: código fuente NestJS
│   ├── main.ts
│   ├── app.module.ts
│   ├── selecciones/          # entity, service, controller, module
│   └── jugadores/            # entity, dto, service, controller, module
├── COMANDOS_DOCKER.md        # 30+ comandos por arquitectura (Criterio 1)
├── GUION_VIDEO.md            # guion del video paso a paso
└── README.md
```

---

## 5. Decisiones de ingeniería (para sustentar)
- **NestJS sirve el frontend** (no un tercer contenedor con Nginx): mantiene la
  demo en dos contenedores, más fácil de explicar. En un proyecto real con SPA
  pesada, separaría el frontend.
- **Dockerfile multi-stage**: la imagen final no incluye el compilador ni las
  devDependencies → más pequeña y con menos superficie de ataque.
- **`init.sql` vs `synchronize:true`**: elegí el script explícito porque la
  actividad pide entregar "el script de la base de datos" y porque en producción
  nunca se deja `synchronize:true` (puede borrar datos).
- **Volumen nombrado**: es lo que convierte la BD en un "sistema persistente
  independiente" del contenedor (Criterio 3).

---

## 6. Cómo se cubre la rúbrica (170 pts)
| Criterio | Puntos | Dónde se cumple |
|----------|-------:|-----------------|
| 30+ comandos Docker, diferenciando arquitectura | 70 | `COMANDOS_DOCKER.md` + Bloque 2 del guion |
| Despliegue web + BD + 7 columnas/tipos + relación + UX/UI | 70 | `docker-compose.yml`, `src/`, `public/`, `init.sql` |
| Persistencia de ≥15 datos, explicada en video | 30 | Volumen `mundial_data` + Bloque 6 y 7 del guion |

---

## 7. Correr la API fuera de Docker (opcional, para desarrollar)
```bash
cp .env.example .env         # apunta a un Postgres local
npm install
npm run build
npm run start:prod
```
