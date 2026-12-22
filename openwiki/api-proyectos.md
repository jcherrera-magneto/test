---
type: module
title: "apps/api y packages/contracts: createApp, tabla proyectos y GET /api/innovacion/proyectos"
description: Arquitectura, modelo de datos y contrato de proyectos de innovación; separa lo implementado de lo que solo está especificado.
verified:
  - by: openwiki/0.5.2
    at: 2026-12-22T20:32:14.889Z
sources:
  - id: openwiki-source-80276df55c8da3940ca5955f
    resource: repo://apps/api/package.json
  - id: openwiki-source-4292db9d44d00e7ab74ca188
    resource: repo://apps/api/src/app.ts
  - id: openwiki-source-01060fcfdb8e6c53682f0a4e
    resource: repo://apps/api/src/db/migrate.ts
  - id: openwiki-source-c1d2c851880aeb2ad9affeff
    resource: repo://apps/api/src/db/migrations/001_proyectos.sql
  - id: openwiki-source-82b97ca57f5581c871414ea8
    resource: repo://openspec/changes/changes/CH-0001-innovation-tracker/contratos/proyectos-api.md
  - id: openwiki-source-7b644dcc7a667849459d9c25
    resource: repo://packages/contracts/src/proyectos.ts
generated: { by: "claude-code", at: "2026-12-22T20:32:14.889Z" }
---

# apps/api y packages/contracts

## Estado real

| Pieza | Estado |
|---|---|
| Tipos `Proyecto`, `ProyectosResponse`, `ErrorResponse` | Implementados en `packages/contracts/src/proyectos.ts` |
| `createApp({ dbPath })`, conexión SQLite, migración 001 | Implementados |
| Seed, `GET /api/innovacion/proyectos`, derivaciones, middleware de errores, `server.ts`, CORS | **Solo especificados** (ST-003 a ST-010) |

Hoy la app Express no registra ninguna ruta ni middleware y no hay punto de entrada que haga `listen`.

## Arquitectura

Implementado: `createApp` (`apps/api/src/app.ts`) crea Express, abre la base con `openDb` (`db/connection.ts`), ejecuta `migrate` y expone la conexión en `app.locals.db`.

Especificado para el módulo `proyectos` (`apps/api/src/modules/proyectos/`):

```
router.ts (sin lógica) -> service.ts (derivaciones y orden) -> repo.ts (SQL) -> SQLite
```

Sin ORM. Las derivaciones van en el service, no en SQL ni en el front.

## Modelo de datos

Tabla `proyectos` (`apps/api/src/db/migrations/001_proyectos.sql`), todas las columnas `NOT NULL` salvo la declaración de la clave:

| Columna | Tipo | Regla |
|---|---|---|
| `id` | TEXT | PRIMARY KEY |
| `nombre`, `area` | TEXT | |
| `dias_delta` | INTEGER | >0 adelantado, <0 atrasado |
| `paso_numero` | INTEGER | CHECK 1..5 |
| `avance` | INTEGER | CHECK 0..100 |
| `fecha_meta` | TEXT | `YYYY-MM-DD` por contrato; la base no lo valida |
| `resp_nombre`, `resp_iniciales` | TEXT | |

El mapeo a `Proyecto` no es 1:1: `paso_numero` pasa a `paso_actual { numero, nombre }`, `resp_*` pasa a `responsable { nombre, iniciales }`, y `estado` no se persiste.

## Contrato de la API

Fuente: `openspec/changes/changes/CH-0001-innovation-tracker/contratos/proyectos-api.md`.

`GET /api/innovacion/proyectos` responde `200 ProyectosResponse` (`periodo`, `proyectos`).

Reglas de negocio:

- `periodo` sale de la variable `PERIODO_ACTUAL`.
- Orden: `fecha_meta` ascendente, desempate por `nombre`.
- `paso_actual.nombre`: 1 Idea, 2 Validación, 3 Prototipo, 4 Piloto, 5 Escalado.
- `estado`: `dias_delta >= 0` es `en_tiempo`; de -5 a -1 es `en_riesgo`; menor que -5 es `atrasado`.
- Error no controlado: `500 { error: "No se pudieron cargar los proyectos" }`, sin stack.
- Los KPIs del portafolio los calcula el front; el back no los envía.
- Seed: 6 proyectos `p1` a `p6`, idempotente; la tabla de valores está en el contrato.

No hay eventos, colas, autenticación ni integraciones con terceros.

## Para cambiar X, toca Y

| Cambio | Toca |
|---|---|
| Forma de `Proyecto` | Contrato `proyectos-api.md`, `packages/contracts/src/proyectos.ts`, `proyectos.test-d.ts` (fija las claves exactas) |
| Columna nueva | Migración nueva `NNN_*.sql` (ver riesgos), `app.test.ts` (compara la lista exacta de columnas) |
| Endpoint | Módulo en `src/modules/<modulo>/` y registro en `app.ts` |
| Ruta o ciclo de vida de la base | `db/connection.ts`, `app.ts` |

## Riesgos no obvios

- `migrate` ejecuta **todos** los `.sql` en cada arranque, en orden alfabético, y no registra cuáles se aplicaron. Un `ALTER TABLE ADD COLUMN` en una migración 002 fallaría en el segundo arranque sobre la misma base. Las migraciones deben ser idempotentes o hay que añadir control de versiones.
- La migración 001 usa `CREATE TABLE IF NOT EXISTS`: editarla no cambia una base que ya tenga la tabla.
- `apps/api` no declara `packages/contracts` en sus dependencias; habrá que añadirlo antes de importar los tipos.
- El código usa imports relativos sin extensión con `"type": "module"` y `moduleResolution: bundler`, y no hay build: un `server.ts` no correrá con `node` sin un runner o compilación.
- `.gitignore` solo excluye `node_modules`; una base en `data/innovacion.db` quedaría sin ignorar.

Ver [operación y harness](operacion-y-harness.md) y [quickstart](quickstart.md).
