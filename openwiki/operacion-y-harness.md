---
type: runbook
title: "Correr, probar, desplegar y harness openspec CH-0001 (tareas T-001 y T-002)"
description: Comandos npm workspaces, pruebas vitest, convenciones, ciclo de agentes harness, contradicciones de openspec y actualización de la wiki.
verified:
  - by: openwiki/0.5.2
    at: 2026-12-22T20:32:14.889Z
sources:
  - id: openwiki-source-0a397c77d17d2807b75f20c5
    resource: repo://openspec/changes/changes/CH-0001-innovation-tracker/estado/T-001.md
  - id: openwiki-source-ac552e417cf87bdd9c2c535c
    resource: repo://openspec/changes/changes/CH-0001-innovation-tracker/estandares.lock
  - id: openwiki-source-35a46586e8d24b99c8d0163a
    resource: repo://openspec/changes/changes/CH-0001-innovation-tracker/subtareas/T-001.md
  - id: openwiki-source-0150f693edc48df510609e20
    resource: repo://openspec/CONTRATOS-NIVEL2.md
  - id: openwiki-source-5b54a58d1b51cd490b0e7162
    resource: repo://package.json
  - id: openwiki-source-e9ae50a66f97c1d78f017344
    resource: repo://packages/contracts/vitest.config.ts
generated: { by: "claude-code", at: "2026-12-22T20:32:14.889Z" }
---

# Operación y harness

## Correr, probar, desplegar

Monorepo npm workspaces (`package.json`): `apps/api` y `packages/contracts`.

| Acción | Comando |
|---|---|
| Todas las pruebas | `npm run test` |
| Lint (solo `tsc --noEmit`) | `npm run lint` |
| Pruebas de la API | `npm run test -w apps/api` |
| Un test de la API | `npx vitest run src/app.test.ts --root apps/api` |
| Contratos (solo typecheck, `*.test-d.ts`) | `npm run test -w packages/contracts` |

No hay forma de **arrancar** la app (ni script `dev`/`start` ni `server.ts`) ni despliegue. La especificación excluye Docker y deploy de T-001. El workflow `.github/workflows/openwiki-update.yml` solo actualiza la wiki.

Variables especificadas, aún sin uso en el código: `PERIODO_ACTUAL`, `PORT`, `VITE_API_URL`.

## Harness openspec

`openspec/CONTRATOS-NIVEL2.md` define un ciclo por subtarea, ejecutado por las skills de `.cursor/skills/`:

```
tarea -> harness-subtareas -> harness-tests -> harness-coder -> harness-validador
                 ^                                                   |
                 +----------------- rechazado ----------------------+
```

- Los tests listados en `tests-manifest.md` son inmutables para el Coder; su `sha256` se verifica.
- Un commit por subtarea: `feat(<tarea>/<subtarea>): <título>`.
- Al superar `max_reintentos` (3) se escala y el ciclo se detiene.
- Plantillas en `openspec/templates/`.

## Cambio CH-0001-innovation-tracker

Ruta real: `openspec/changes/changes/CH-0001-innovation-tracker/`.

| Tarea | Alcance | Estado |
|---|---|---|
| T-001 | API: esquema, seed, `GET /api/innovacion/proyectos` | ST-001 y ST-002 aprobadas; ST-003 a ST-010 pendientes |
| T-002 | Web: pantalla `/portafolio` en `apps/web` | Definida; `apps/web` no existe |

`estado/T-001.md` marca `fase: tests`, `subtarea_actual: ST-003`, modo `autonomo`.

## Convenciones (`estandares.lock`)

- Node 20, TypeScript estricto, Express 4, `better-sqlite3`, sin ORM.
- `app.ts` crea la app sin `listen`; las pruebas HTTP usan `supertest`, base `":memory:"`.
- Errores en un único middleware: `{ error: string }`.
- Los tipos compartidos viven solo en `packages/contracts`, escritos a mano desde `contratos/*.md`.
- Fechas ISO 8601 como string.
- Front (especificado): React 18 + Vite, CSS modules, texto en español, fetch solo en hooks.

## Contradicciones entre especificación y repositorio

- El contrato del harness usa `openspec/changes/<change-id>/`; los archivos están bajo `openspec/changes/changes/`. Las rutas que siguen las skills no coinciden.
- `estandares.lock` y el plan declaran `apps/web`, script `dev`, `seed.ts` (`npm run seed`) y `server.ts`: nada de eso existe.
- `estandares.lock` dice lint con eslint y `tsc`; los scripts solo corren `tsc`.
- `estandares.lock` muestra `createApp({ db })`; el código y T-001 usan `createApp({ dbPath })`.
- El contrato muestra `CREATE TABLE`; la migración usa `CREATE TABLE IF NOT EXISTS`.
- El historial contiene commits de un front de portafolio en la raíz (`src/`) que el commit `3d15aba` eliminó; no hay consumidor de la API en el árbol actual.

## Actualizar la wiki (agente `archiver`)

1. Actualizar con OpenWiki (`openwiki_begin` en modo `update`).
2. Revisar el diff de `openwiki/` contra código y pruebas.
3. No editar `.page-manifest.json`, `.last-update.json` ni `.claims/`.

Ver [API y contratos](api-proyectos.md) y [quickstart](quickstart.md).
