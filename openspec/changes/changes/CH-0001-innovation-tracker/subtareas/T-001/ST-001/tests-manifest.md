---
subtarea_id: ST-001
tarea_id: T-001
aprobado_dev: true # auto (modo_autonomia)
runner: vitest
comando: npx vitest run src/proyectos.test-d.ts --root packages/contracts --typecheck --typecheck.only
tests:
  - path: packages/contracts/src/proyectos.test-d.ts
    sha256: f54f64ba9cdee95f0bd65079a532dde8610ef36dd0291aeac303aaaab06dfe0a
    casos: [CA-4]
evidencia_rojo: |
  ❯  TS  src/proyectos.test-d.ts (1 test | 1 failed)
     × los tipos del contrato coinciden con proyectos-api.md#Tipos
       → Cannot find module './proyectos' or its corresponding type declarations.

  Test Files  1 failed (1)
        Tests  1 failed (1)
---
## Qué verifica cada test

- `los tipos del contrato coinciden con proyectos-api.md#Tipos` → ST-001 / CA-4: `EstadoProyecto`, `PasoNombre`, `Proyecto` (claves exactas y anidados `paso_actual` / `responsable`), `ProyectosResponse` y `ErrorResponse` coinciden con la sección Tipos del contrato.

## Supuestos

- El repo no tenía runner ni `packages/`. Se añadió el workspace `packages/contracts` con Vitest 3 typecheck (`.test-d.ts`) para poder ejecutar este test. No se creó `proyectos.ts` (producción).
- `avance` entero 0..100 y formato `YYYY-MM-DD` de `fecha_meta` son runtime; ST-007 los cubre. Aquí solo existe el tipo `number` / `string`.
- Comando filtrado respecto a `estandares.lock` (`--root apps/api`): este paquete es `packages/contracts`, no `apps/api`.
