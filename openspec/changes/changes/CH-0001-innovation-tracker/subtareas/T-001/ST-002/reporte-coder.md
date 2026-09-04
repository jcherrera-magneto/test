---
subtarea_id: ST-002
tarea_id: T-001
commit: 8e4d3752fb69c50f2fa2e4a6987d22a1205581f5
tests_verdes: true
comando_ejecutado: npx vitest run src/app.test.ts --root apps/api
evidencia_verde: |
  ✓ src/app.test.ts (1 test) 99ms

  Test Files  1 passed (1)
        Tests  1 passed (1)
archivos_modificados:
  - apps/api/src/app.ts
  - apps/api/src/db/connection.ts
  - apps/api/src/db/migrate.ts
  - apps/api/src/db/migrations/001_proyectos.sql
---
## Decisiones

`CREATE TABLE IF NOT EXISTS` para que `migrate` dos veces no falle (CA-1). Esquema copiado del contrato, con los CHECK de `paso_numero` y `avance`. `createApp({ dbPath })` abre SQLite, migra y deja la conexión en `app.locals.db`. Sin rutas ni seed.

## Fuera de alcance detectado

package.json / vitest de `apps/api` y `app.test.ts` los dejó harness-tests; no van en este commit. Seed, router y CORS son ST-003 / ST-006.

## Dudas para el dev

Ninguna.
