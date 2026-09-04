---
subtarea_id: ST-001
tarea_id: T-001
commit: e4c2077ff6528e7c35b63824033a445a418b072f
tests_verdes: true
comando_ejecutado: npx vitest run src/proyectos.test-d.ts --root packages/contracts --typecheck --typecheck.only
evidencia_verde: |
  ✓  TS  src/proyectos.test-d.ts (1 test)

  Test Files  1 passed (1)
        Tests  1 passed (1)
  Type Errors  no errors
archivos_modificados:
  - packages/contracts/src/proyectos.ts
---
## Decisiones

Tipos copiados tal cual de `contratos/proyectos-api.md` sección Tipos. Un solo archivo, sin barrel `index.ts`: `archivos_objetivo` no lo pedía y el test importa `./proyectos`.

## Fuera de alcance detectado

El workspace `packages/contracts` (package.json, tsconfig, vitest) y el test `.test-d.ts` los dejó harness-tests para poder correr typecheck; no forman parte de este commit. El árbol todavía tiene el front anterior en HEAD (T-001 viejo) y openspec en otra ruta; no se tocó.

## Dudas para el dev

Ninguna para ST-001. El paquete npm se llama `contracts`; T-002 / `apps/api` tendrán que importarlo cuando existan.
