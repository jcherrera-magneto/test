---
subtarea_id: ST-001
tarea_id: T-001
aprobado_dev: true
runner: "npx vitest run"
comando: "npx vitest run --typecheck src/features/portafolio/api/types.test-d.ts"
tests:
  - path: src/features/portafolio/api/types.test-d.ts
    sha256: fa8a54175a22d3e634da0e449697a32393d4a422890d83a05858b037a2da2886
    casos: [CA-1, CA-6]
evidencia_rojo: |
  FAIL  src/features/portafolio/api/types.test-d.ts > tipos del contrato GET /api/innovacion/proyectos
  TypeCheckError: Module '"./types"' has no exported member 'GetProyectosError'.
  TypeCheckError: Module '"./types"' has no exported member 'GetProyectosResponse'.
  TypeCheckError: Module '"./types"' has no exported member 'PasoNombre'.
  TypeCheckError: Module '"./types"' has no exported member 'Proyecto'.

  Test Files  1 failed (1)
---
## Qué verifica cada test

- `GetProyectosResponse declara periodo string y proyectos Proyecto[]` → CA-1 (forma de la respuesta 200).
- `Proyecto declara los campos del contrato` → CA-1 (id, nombre, area, estado, dias_delta, paso_actual, avance, fecha_meta, responsable).
- `PasoNombre es la union de los cinco pasos` → CA-1 (`Idea | Validación | Prototipo | Piloto | Escalado`).
- `GetProyectosError declara el cuerpo 500 con error string` → CA-6.

## Supuestos

- Los tipos se verifican con `expectTypeOf` + `vitest --typecheck` (son tipos, no valores runtime). El archivo usa el sufijo `.test-d.ts` que Vitest recolecta solo en typecheck.
- El nombre `GetProyectosError` no está en el contrato; se usa para el cuerpo `{ error: string }` del 500.
- `paso_actual.numero` se afirma como `1 | 2 | 3 | 4 | 5` (el contrato dice `1..5`).
- `src/features/portafolio/api/types.ts` existe como módulo vacío (`export {}`) para que el import resuelva. El rojo es “no exported member”, no “Cannot find module”.
