# Contratos del Nivel 2 — Orquestador de Proyecto

Define qué recibe y qué entrega cada agente del loop de proyecto. Todo artefacto es
markdown con frontmatter YAML, versionado en git, bajo `openspec/changes/<change-id>/`.
El filesystem es el lenguaje entre agentes: un agente **lee** un archivo y **escribe** otro.
Ningún agente edita el artefacto de otro, salvo donde se indica explícitamente.

## Layout de artefactos

```
openspec/changes/<change-id>/
├── plan.md                         # Nivel 1 · aprobado en G2 (solo lectura aquí)
├── contratos/                      # Nivel 1 · back es la fuente de la verdad (solo lectura)
├── tareas/
│   └── <tarea-id>.md               # INPUT del Nivel 2 (sale del plan.md)
├── subtareas/
│   ├── <tarea-id>.md               # OUTPUT SubTareas · compuerta g2.1
│   └── <tarea-id>/
│       └── <st-id>/
│           ├── tests-manifest.md   # OUTPUT Generación de Tests · compuerta g2.2
│           ├── reporte-coder.md    # OUTPUT Coder
│           └── veredicto.md        # OUTPUT Validador
└── estado/
    └── <tarea-id>.md               # estado del loop (lo escribe cada agente al terminar)
```

## Flujo y compuertas

```
tareas/<id>.md
   │
   ▼
[harness-subtareas] ──► subtareas/<id>.md ──► g2.1 (dev valida subtareas y criterios)
   │                                             │
   ▼  por cada subtarea en orden                 │
[harness-tests] ──► tests en rojo + tests-manifest.md ──► g2.2 (dev aprueba tests en rojo)
   │
   ▼
[harness-coder] ──► código + reporte-coder.md
   │
   ▼
[harness-validador] ──► veredicto.md
   ├─ aprobado  → siguiente subtarea · al terminar todas → Validación general (Nivel 1)
   └─ rechazado → diagnóstico a harness-subtareas · intento += 1
                  intento > max_reintentos (3) → escalar_g3 = true · STOP
```

### `modo_autonomia` (viene en la tarea)

| valor         | g2.1 (subtareas)         | g2.2 (tests en rojo)     | G3 (fallo)      |
|---------------|--------------------------|--------------------------|-----------------|
| `supervisado` | espera `aprobado_dev`    | espera `aprobado_dev`    | siempre escala  |
| `semi`        | continúa sin esperar     | espera `aprobado_dev`    | siempre escala  |
| `autonomo`    | continúa sin esperar     | continúa sin esperar     | siempre escala  |

"Esperar" = el agente escribe el artefacto con `aprobado_dev: false`, actualiza `estado/`
y **termina su turno**. No continúa hasta que el dev cambie el campo a `true`.
G3 nunca es opcional: agotar reintentos siempre detiene el loop.

---

## INPUT · `tareas/<tarea-id>.md`

Lo produce el Planner (Nivel 1). El Nivel 2 lo trata como solo lectura.

```yaml
---
id: T-001
change_id: CH-2026-042
repo: nombre-del-repo
titulo: Exponer endpoint de consulta de vacantes
depende_de: []                 # ids de tareas que deben estar aprobadas antes
contratos:                     # rutas relativas al change
  - contratos/vacantes-api.md
modo_autonomia: supervisado    # supervisado | semi | autonomo
max_reintentos: 3
estandares_lock: estandares.lock   # estándares congelados en G2
---
```

Cuerpo obligatorio:

- `## Objetivo` — una frase: qué debe existir al terminar.
- `## Alcance` — `### Incluye` / `### No incluye`.
- `## Módulos afectados` — rutas o paquetes del repo.
- `## Criterios de aceptación` — lista GWT (Given / When / Then). Cada criterio con id `CA-n`.
- `## Restricciones` — reglas de arquitectura, feature flag, retroactividad, UX.

---

## 1 · SubTareas · `subtareas/<tarea-id>.md`

**Lee:** `tareas/<id>.md`, `contratos/*`, `estandares.lock`, OpenWiki del repo, y si `intento > 0`, el
`veredicto.md` rechazado de la subtarea afectada.
**Escribe:** `subtareas/<id>.md` (crea o reescribe solo las subtareas afectadas) y `estado/<id>.md`.

```yaml
---
tarea_id: T-001
intento: 0                     # global de la tarea; lo incrementa el Validador
aprobado_dev: false            # compuerta g2.1
generado: 2026-09-01T10:00:00Z
---
```

Cuerpo: una sección por subtarea, en orden de ejecución.

```markdown
## ST-001 · <título corto>
- estado: pendiente            # pendiente | tests_ok | codigo_ok | aprobada | rechazada
- archivos_objetivo: [src/vacantes/controller.ts]
- contrato: contratos/vacantes-api.md#GET-vacantes
- cubre: [CA-1, CA-2]          # criterios de la tarea que cierra esta subtarea
- depende_de: []
- feedback_validador: null     # se llena desde veredicto.diagnostico en reintentos

### Criterio de aceptación
Given ... When ... Then ...

### Notas
Decisiones, supuestos, dudas para el dev.
```

Reglas: atómica = un solo comportamiento verificable por un test; toda `CA-n` de la tarea
debe aparecer en algún `cubre`; nada fuera del `Alcance/No incluye`.

---

## 2 · Generación de Tests · `subtareas/<tarea-id>/<st-id>/tests-manifest.md`

**Lee:** la subtarea, su contrato, `estandares.lock` (convenciones de test del repo).
**Escribe:** archivos de test **en el repo** (ubicación según convención del repo) + el manifest.

```yaml
---
subtarea_id: ST-001
tarea_id: T-001
aprobado_dev: false            # compuerta g2.2
runner: "<comando detectado del repo>"
comando: "<comando exacto para correr SOLO estos tests>"
tests:
  - path: src/vacantes/__tests__/controller.spec.ts
    sha256: <hash del archivo>
    casos: [CA-1, CA-2]
evidencia_rojo: |
  <salida recortada del runner mostrando los tests fallando>
---
```

Cuerpo: `## Qué verifica cada test` (mapa test → criterio) y `## Supuestos` (fixtures, mocks).
Reglas: los tests deben fallar por la razón correcta (funcionalidad ausente, no error de sintaxis);
son **inmutables** para el Coder; el hash es la prueba.

---

## 3 · Coder · `subtareas/<tarea-id>/<st-id>/reporte-coder.md`

**Lee:** el manifest, la subtarea, el contrato, `estandares.lock`, OpenWiki.
**Escribe:** código en el repo + el reporte. Commit por subtarea.

```yaml
---
subtarea_id: ST-001
tarea_id: T-001
commit: <sha>
tests_verdes: true
comando_ejecutado: "<mismo comando del manifest>"
evidencia_verde: |
  <salida recortada del runner en verde>
archivos_modificados:
  - src/vacantes/controller.ts
  - src/vacantes/service.ts
---
```

Cuerpo: `## Decisiones` (por qué así), `## Fuera de alcance detectado` (cosas que vio y no tocó),
`## Dudas para el dev`.
Reglas: mínimo necesario para poner en verde; prohibido tocar cualquier `path` del manifest;
prohibido tocar archivos fuera de `archivos_objetivo` sin justificarlo en Decisiones.

---

## 4 · Validador · `subtareas/<tarea-id>/<st-id>/veredicto.md`

**Lee:** manifest, reporte-coder, subtarea, contrato, diff del commit.
**Escribe:** el veredicto, actualiza `estado` de la subtarea en `subtareas/<id>.md`
(único caso donde un agente edita el artefacto de otro, solo el campo `estado`
y `feedback_validador`) y `estado/<id>.md`.

```yaml
---
subtarea_id: ST-001
tarea_id: T-001
veredicto: aprobado            # aprobado | rechazado
intento: 1
escalar_g3: false              # true cuando intento > max_reintentos
correctitud:
  tests_verdes: true
  lint_ok: true
  manifest_intacto: true       # hashes de tests coinciden
  solo_archivos_objetivo: true
fidelidad:
  - criterio: CA-1
    cumple: true
    evidencia: "test X cubre Given/When/Then; implementación en controller.ts:42"
  - criterio: CA-2
    cumple: false
    evidencia: "el test pasa pero el contrato exige paginación y no está"
---
```

Cuerpo si `rechazado`:

```markdown
## Diagnóstico
- causa_raiz: <una frase>
- tipo: subtarea_mal_definida | test_insuficiente | implementacion_incorrecta | contrato_ambiguo
- destinatario: harness-subtareas     # siempre; SubTareas decide si re-generar tests o no
- accion_sugerida: <qué cambiar en la subtarea / criterio / test>
```

Reglas: rechaza si falla **cualquier** ítem de correctitud o cualquier criterio de fidelidad;
el diagnóstico es para SubTareas, nunca para el Coder directamente (evita loops sin control);
al escalar a G3 no propone soluciones, solo resume los 3 intentos.

---

## Estado del loop · `estado/<tarea-id>.md`

Todos los agentes lo actualizan al terminar. Es lo que el orquestador (o el dev) mira
para saber dónde va el loop y qué compuerta está pendiente.

```yaml
---
tarea_id: T-001
modo_autonomia: supervisado
fase: tests                    # subtareas | g2.1 | tests | g2.2 | coder | validador | g3 | terminada
subtarea_actual: ST-002
intento: 1
max_reintentos: 3
compuerta_pendiente: g2.2      # null si no hay
ultimo_agente: harness-tests
actualizado: 2026-09-01T10:30:00Z
---
## Historial
- 10:00 harness-subtareas · 4 subtareas · esperando g2.1
- 10:12 dev · g2.1 aprobado
- 10:20 harness-tests · ST-001 · 3 tests en rojo · esperando g2.2
```
