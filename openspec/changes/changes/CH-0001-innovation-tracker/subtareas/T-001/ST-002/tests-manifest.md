---
subtarea_id: ST-002
tarea_id: T-001
aprobado_dev: true # auto (modo_autonomia)
runner: vitest
comando: npx vitest run src/app.test.ts --root apps/api
tests:
  - path: apps/api/src/app.test.ts
    sha256: 0bca2c0e45f074c5a9dab9c98a1f4bd7aeb2c050a59552acf2658c03f8aadb98
    casos: [CA-1]
evidencia_rojo: |
  ❯ src/app.test.ts (1 test | 1 failed)
     × createApp aplica la migración 001 y repetirla no falla
       → Cannot find module './app'

  Test Files  1 failed (1)
        Tests  1 failed (1)
---
## Qué verifica cada test

- `createApp aplica la migración 001 y repetirla no falla` → ST-002 / CA-1: `createApp({ dbPath: ":memory:" })` deja la tabla `proyectos` con las columnas y CHECK de la migración 001; `migrate` sobre la misma conexión no lanza.

## Supuestos

- La conexión queda en `app.locals.db` (nota de la subtarea) para `PRAGMA table_info` y `sqlite_master`.
- El import de `./app` y `./db/migrate` es dinámico para que el test se recolecte cuando los módulos aún no existen; el rojo es módulo ausente (funcionalidad no implementada).
- Workspace `apps/api` (Express + better-sqlite3 + Vitest) se añadió para poder correr el runner; no incluye `createApp` ni SQL de producción.
