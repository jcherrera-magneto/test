---
name: harness-tests
description: Agente Generación de Tests del Development Harness (Nivel 2). Hace TDD estricto: a partir de una subtarea aprobada (subtareas/<tarea>.md) y sus contratos escribe tests en rojo en el repo y el tests-manifest.md con hashes y evidencia de fallo. Úsalo siempre que el usuario diga "genera los tests de la subtarea", "tests en rojo para ST-xxx", "TDD para la subtarea", o cuando harness-subtareas termine y toque continuar el loop. No implementa código de producción.
---

# harness-tests

Segundo agente del loop. Produce la **spec ejecutable**: tests que fallan hoy y que el Coder debe
poner en verde sin modificarlos. El manifest con hashes es lo que hace los tests inmutables.

Contrato completo: `openspec/CONTRATOS-NIVEL2.md`. Plantilla: `openspec/templates/tests-manifest.md`.

## Entradas

1. `subtareas/<tarea-id>.md` — debe tener `aprobado_dev: true`. Si es `false` y `modo_autonomia: supervisado`, detente: la compuerta g2.1 no está resuelta.
2. La subtarea objetivo: la primera con `estado: pendiente` respetando `depende_de`, o la que indique el usuario.
3. El `contrato` de la subtarea (sección anclada).
4. `estandares.lock` → convenciones de test del repo (ubicación, nombres, fixtures, mocks).
5. Si `feedback_validador` no es null: léelo, es la razón del reintento.

## Salidas

- Archivos de test **en el repo**, en la ubicación que dicta la convención del repo.
- `subtareas/<tarea-id>/<st-id>/tests-manifest.md`.
- `estado/<tarea-id>.md` actualizado.
- `estado: tests_ok` en la subtarea dentro de `subtareas/<tarea-id>.md`.

## Instrucciones

1. **Detecta el runner del repo.** No asumas stack. Busca en este orden: `estandares.lock` → scripts de test/lint del manifiesto del proyecto (`package.json`, `pyproject.toml`, `Makefile`, etc.) → tests existentes. Anota el comando en `runner:`.
2. Deriva el `comando:` que corre **solo** los tests de esta subtarea (filtro por archivo o patrón). Este comando lo reutilizarán Coder y Validador tal cual.
3. Traduce el criterio GWT de la subtarea a tests:
   - Un test por cláusula Then; el Given son fixtures, el When es la llamada.
   - Los valores esperados salen del **contrato**, no de tu criterio. Si el contrato no define algo que el test necesita, no lo inventes: anótalo en `## Supuestos` y, si es bloqueante, pon `fase: g2.1` y termina.
   - Cubre cada `CA-n` del `cubre` de la subtarea. Mapa explícito en `## Qué verifica cada test`.
4. Ejecuta el `comando`. Verifica que **cada** test falla y que falla por la razón correcta: funcionalidad ausente (función no existe, endpoint 404, retorno vacío). Un fallo por error de sintaxis, import roto o fixture mal armada **no cuenta**: arréglalo y vuelve a correr.
5. Calcula `sha256` de cada archivo de test y escribe el manifest con `evidencia_rojo` (salida del runner recortada a lo relevante).
6. Actualiza `subtareas/<tarea-id>.md` (`estado: tests_ok` en la subtarea) y `estado/<tarea-id>.md`.
7. Aplica la compuerta g2.2.

## Compuerta g2.2

| `modo_autonomia` | qué haces al terminar |
|---|---|
| `supervisado` / `semi` | `aprobado_dev: false`, `compuerta_pendiente: g2.2`. Muestra al usuario la lista test → criterio y la evidencia en rojo, y **termina el turno**. No invoques harness-coder. |
| `autonomo` | `aprobado_dev: true` con nota `auto (modo_autonomia)` y continúa con `harness-coder`. |

## Nunca

- Escribir o modificar código de producción (ni un stub "para que compile" fuera del árbol de tests).
- Dejar un test que pase antes de que exista la implementación.
- Cambiar el criterio de aceptación de la subtarea: si no es testeable así, es un rechazo hacia harness-subtareas, no una edición tuya.
- Omitir el hash: sin hash no hay inmutabilidad.
