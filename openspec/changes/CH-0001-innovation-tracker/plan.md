---
change_id: CH-0001-innovation-tracker
titulo: Tracker de proyectos de innovación (portafolio, ruta, paso, cronograma, experimentos)
repos: [innovation-tracker-web]
aprobado_g2: true          # marcado a mano para la prueba del harness
estandares_lock: estandares.lock
---
## Contexto
Seis pantallas según mockup `harnessFlow` (test.pdf): Portafolio, Ruta del proyecto,
Detalle de paso, Cronograma, Ruta compacta, Experimentos. Back aún no existe: el contrato
`contratos/proyectos-api.md` es la fuente de verdad y el front consume un cliente mockeable.

## Tareas (orden sugerido)
| id    | pantalla                                   | estado    |
|-------|--------------------------------------------|-----------|
| T-001 | Portafolio · KPIs + grid de tarjetas       | lista     |
| T-002 | Ruta del proyecto · stepper vertical 5 pasos | futura  |
| T-003 | Detalle de paso · docs, demos, checklist   | futura    |
| T-004 | Cronograma · barras por proyecto           | futura    |
| T-005 | Ruta compacta · header con stepper horizontal | futura |
| T-006 | Experimentos · kanban 4 columnas           | futura    |

Solo T-001 está definida. Las demás se escriben cuando T-001 pase Validación general.
