-- =====================================================================
--  Base de datos: mundial2026
--  Modelo entidad-relacion 1:N  ->  selecciones (1) --- (N) jugadores
--  Cada tabla incluye 7+ columnas con tipos de datos diferentes.
--  Este archivo se monta en /docker-entrypoint-initdb.d/ y Postgres lo
--  ejecuta automaticamente la PRIMERA vez que se crea el volumen de datos.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Tabla "selecciones"  (lado 1 de la relacion)
-- Tipos: entero (SERIAL/INTEGER), cadena (VARCHAR), fecha (DATE),
--        booleano (BOOLEAN), decimal (NUMERIC)
-- ---------------------------------------------------------------------
CREATE TABLE selecciones (
    id                   SERIAL        PRIMARY KEY,                 -- entero (autoincremental)
    nombre               VARCHAR(80)   NOT NULL UNIQUE,             -- cadena
    confederacion        VARCHAR(20)   NOT NULL,                    -- cadena
    ranking_fifa         INTEGER       NOT NULL,                    -- entero
    fecha_clasificacion  DATE          NOT NULL,                    -- fecha
    es_anfitrion         BOOLEAN       NOT NULL DEFAULT FALSE,      -- booleano
    valor_plantel_musd   NUMERIC(10,2) NOT NULL DEFAULT 0          -- decimal (millones USD)
);

-- ---------------------------------------------------------------------
-- Tabla "jugadores"  (lado N de la relacion)
-- Tipos: entero (SERIAL/SMALLINT/INTEGER), cadena (VARCHAR), fecha (DATE),
--        decimal (NUMERIC), booleano (BOOLEAN) + clave foranea
-- ---------------------------------------------------------------------
CREATE TABLE jugadores (
    id                SERIAL       PRIMARY KEY,                     -- entero (autoincremental)
    nombre            VARCHAR(100) NOT NULL,                        -- cadena
    dorsal            SMALLINT     NOT NULL,                        -- entero (pequeno)
    posicion          VARCHAR(30)  NOT NULL,                        -- cadena
    fecha_nacimiento  DATE         NOT NULL,                        -- fecha
    altura_m          NUMERIC(3,2) NOT NULL,                        -- decimal (metros)
    es_capitan        BOOLEAN      NOT NULL DEFAULT FALSE,          -- booleano
    seleccion_id      INTEGER      NOT NULL                         -- clave foranea (entero)
        REFERENCES selecciones(id) ON DELETE CASCADE
);

-- Indice para acelerar el JOIN por la clave foranea
CREATE INDEX idx_jugadores_seleccion ON jugadores(seleccion_id);

-- ---------------------------------------------------------------------
-- Semilla del lado "1": cargamos las selecciones para que el formulario
-- tenga opciones desde el primer arranque. Los JUGADORES se ingresan en
-- vivo desde la app durante el video (requisito: "ingresar 15 datos").
-- ---------------------------------------------------------------------
INSERT INTO selecciones
    (nombre, confederacion, ranking_fifa, fecha_clasificacion, es_anfitrion, valor_plantel_musd)
VALUES
    ('Estados Unidos', 'Concacaf', 16, '2024-06-01', TRUE,  520.00),
    ('Mexico',         'Concacaf', 15, '2024-06-01', TRUE,  210.50),
    ('Canada',         'Concacaf', 48, '2024-06-01', TRUE,  180.75),
    ('Argentina',      'Conmebol',  1, '2025-09-04', FALSE, 640.00),
    ('Brasil',         'Conmebol',  5, '2025-09-09', FALSE, 930.00),
    ('Colombia',       'Conmebol', 12, '2025-09-09', FALSE, 420.00),
    ('Francia',        'UEFA',      2, '2025-10-11', FALSE, 1100.00),
    ('Espana',         'UEFA',      3, '2025-10-14', FALSE, 1050.00);
