# Comandos Docker — organizados por la arquitectura de Docker

> Esta lista cubre el **Criterio 1 (70 pts)**. Para sacar "Excelente" no basta
> con listar 30 comandos: hay que **diferenciar la arquitectura y los usos**.
> Por eso están agrupados según los componentes que explica la Lectura
> Fundamental (sección 3): *Engine/daemon, Client/CLI, Registry, Images,
> Containers, Volumes, Networks* y, encima de todo, *Compose*.
>
> En el video, antes de cada bloque, di en una frase **qué componente de la
> arquitectura estás tocando**. Eso es lo que da el puntaje completo.

---

## 0. Verificar la instalación
```bash
docker --version            # versión del CLI
docker compose version      # versión de Compose v2
docker run hello-world      # prueba de extremo a extremo (descarga + ejecuta)
```

## A. Docker Engine / Daemon (dockerd)
> El daemon `dockerd` es el "servidor" que crea y gestiona todo. Estos comandos
> consultan su estado y los recursos que administra.
```bash
docker info                 # 1  estado del daemon: contenedores, imágenes, driver, recursos
docker version              # 2  versiones de CLIENTE y SERVIDOR por separado (modelo cliente-servidor)
docker system df            # 3  espacio usado por imágenes, contenedores y volúmenes
docker system prune         # 4  libera recursos no usados (limpieza global)
docker events               # 5  flujo de eventos del daemon en tiempo real
```

## B. Docker Client / CLI
> El CLI es el punto de entrada del usuario; traduce tus comandos a llamadas a
> la REST API del daemon.
```bash
docker help                 # 6  ayuda general del cliente
docker run --help           # 7  ayuda específica de un comando (opciones)
docker context ls           # 8  a qué daemon apunta el cliente (puede ser remoto)
```

## C. Docker Registry (Docker Hub)
> El registry es el repositorio de imágenes. Por defecto, Docker Hub.
```bash
docker search postgres      # 9   buscar imágenes en el registry
docker pull postgres:16-alpine   # 10  descargar una imagen del registry
docker login                # 11  autenticarse para poder publicar
docker push <usuario>/<img> # 12  publicar tu imagen al registry
```

## D. Docker Images
> Plantillas de solo lectura, construidas por **capas** (cada instrucción del
> Dockerfile = una capa).
```bash
docker images               # 13  listar imágenes locales
docker build -t mundial-api .     # 14  construir una imagen desde el Dockerfile
docker history mundial-api  # 15  ver las CAPAS de una imagen (clave para explicar arquitectura)
docker image inspect mundial-api  # 16  metadatos en JSON (capas, env, entrypoint)
docker tag mundial-api mundial-api:v1   # 17  etiquetar/versionar una imagen
docker rmi hello-world      # 18  eliminar una imagen
docker image prune          # 19  borrar imágenes "colgadas" (dangling)
```

## E. Docker Containers — ciclo de vida (Figura 3 de la lectura)
> Una instancia ejecutable de una imagen. Estos comandos recorren el ciclo
> Creado → En ejecución → Pausado → Detenido → Eliminado.
```bash
docker create --name demo postgres:16-alpine   # 20  CREAR sin ejecutar
docker start demo           # 21  INICIAR un contenedor creado/detenido
docker run -d --name demo2 -e POSTGRES_PASSWORD=x postgres:16-alpine  # 22  crear + iniciar
docker ps                   # 23  contenedores EN EJECUCIÓN
docker ps -a                # 24  TODOS (incluye detenidos)
docker pause demo2          # 25  PAUSAR (señal SIGSTOP, mantiene memoria)
docker unpause demo2        # 26  REANUDAR
docker stop demo2           # 27  DETENER ordenadamente (SIGTERM → SIGKILL)
docker restart demo2        # 28  detener + iniciar
docker kill demo2           # 29  forzar fin inmediato (SIGKILL)
docker logs demo2           # 30  ver la salida del contenedor
docker exec -it demo2 bash  # 31  entrar a un contenedor en ejecución
docker top demo2            # 32  procesos dentro del contenedor
docker stats --no-stream    # 33  uso de CPU/RAM por contenedor
docker rm demo demo2        # 34  ELIMINAR contenedores (deben estar detenidos)
docker stop $(docker ps -aq)   # 35  detener TODOS de una vez
```

## F. Docker Volumes — persistencia
> Los volúmenes guardan datos **fuera** del ciclo de vida del contenedor: por
> eso los datos sobreviven aunque borres el contenedor. Es el corazón del
> Criterio 3 (Pruebas).
```bash
docker volume ls            # 36  listar volúmenes
docker volume inspect mundial2026-docker_mundial_data   # 37  ruta y metadatos del volumen
docker volume create datos_demo    # 38  crear un volumen
docker volume rm datos_demo        # 39  eliminar un volumen
```

## G. Docker Networks
> Compose crea una red propia donde los servicios se ven por nombre (`api` → `db`).
```bash
docker network ls           # 40  listar redes
docker network inspect mundial2026-docker_default   # 41  ver qué contenedores están en la red
docker network create demo_net     # 42  crear una red puente
```

## H. Docker Compose — orquestación
> Levanta y conecta varios contenedores con un solo archivo declarativo.
```bash
docker compose build        # 43  construir las imágenes definidas en el compose
docker compose up -d        # 44  levantar todo en segundo plano
docker compose ps           # 45  estado de los servicios
docker compose logs -f api  # 46  seguir los logs de un servicio
docker compose exec db psql -U mundial -d mundial2026   # 47  abrir psql dentro del contenedor db
docker compose down         # 48  parar y eliminar contenedores (CONSERVA el volumen)
docker compose down -v      # 49  igual, pero TAMBIÉN borra el volumen (resetea la BD)
```

---

### Por qué esta organización suma puntos
Cada bloque corresponde a una pieza de la **Figura 2 (arquitectura)** y de la
**Figura 3 (ciclo de vida)** de la lectura. Cuando en el video digas
"ahora estoy trabajando con el *registry*", "esto es una *imagen* y aquí están
sus *capas*", "este es el ciclo de vida del *contenedor*", "y este *volumen* es
lo que hace que los datos persistan", estás demostrando que entiendes la
arquitectura, no solo que memorizaste comandos.
