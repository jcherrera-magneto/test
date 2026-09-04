---
change_id: CH-0001-innovation-tracker
titulo: Tracker de proyectos de innovación — back + front funcionales
repos: [innovation-tracker]          # monorepo
loops:
  - { repo: innovation-tracker, paquete: apps/api, tareas: [T-001] }
  - { repo: innovation-tracker, paquete: apps/web, tareas: [T-002] }
aprobado_g2: true                    # marcado a mano para la prueba del harness
estandares_lock: estandares.lock
---
## Contexto
Tracker de innovación según mockup (test.pdf): Portafolio, Ruta del proyecto, Detalle de paso,
Cronograma, Ruta compacta, Experimentos. Monorepo `innovation-tracker` con `apps/api`
(Express + SQLite) y `apps/web` (React + Vite). **El back es la fuente de la verdad**: cada
pantalla se entrega como pareja de tareas (back primero, front después), y el contrato en
`contratos/` es lo que ambas comparten.

## Objetivo de este change
Al cerrar: `npm run dev` levanta API y web, y `/portafolio` muestra datos reales desde SQLite.

## Tareas
| id    | paquete  | qué                                              | depende_de | estado  |
|-------|----------|--------------------------------------------------|------------|---------|
| T-001 | apps/api | Esquema + seed + `GET /api/innovacion/proyectos` | —          | lista   |
| T-002 | apps/web | Portafolio · KPIs + grid de tarjetas             | T-001      | lista   |
| T-003 | apps/api | `GET /proyectos/:id` con pasos y entregables     | T-001      | futura  |
| T-004 | apps/web | Ruta del proyecto · stepper 5 pasos              | T-003      | futura  |
| T-005 | apps/api | Docs / demos / checklist por paso                | T-003      | futura  |
| T-006 | apps/web | Detalle de paso                                  | T-005      | futura  |
| T-007 | apps/web | Cronograma (usa T-001)                           | T-001      | futura  |
| T-008 | apps/api | Experimentos CRUD básico                         | T-001      | futura  |
| T-009 | apps/web | Experimentos · kanban 4 columnas                 | T-008      | futura  |

Solo T-001 y T-002 están definidas. Orden de ejecución del harness: T-001 completa
(hasta Validación general) → T-002.

## Validación general (Nivel 1) de este change
- `npm run test` verde en ambos paquetes.
- Con la API corriendo, `apps/web` renderiza `/portafolio` con los 6 proyectos del seed
  sin mocks (test de integración manual o e2e ligero).
