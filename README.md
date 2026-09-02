# Development Harness · Nivel 2 (Orquestador de Proyecto)

Cuatro skills de Cursor que implementan el loop de proyecto:

```
harness-subtareas → g2.1 → harness-tests → g2.2 → harness-coder → harness-validador
        ▲                                                              │
        └──────────────── rechazo + diagnóstico (máx. 3) ──────────────┘
                                                                       └─ intento > 3 → G3 (dev)
```

## Instalación

Copia `.cursor/` y `openspec/` a la raíz del repo. Cursor descubre las skills al iniciar
(`.cursor/skills/<nombre>/SKILL.md`); reinicia el agente si las agregas a mitad de sesión.
Para usarlas también desde Claude Code / Codex, copia la misma carpeta a `.agents/skills/`.

## Uso

1. Crea `openspec/changes/<change>/tareas/T-001.md` desde `openspec/templates/tarea.md`.
   Fija `modo_autonomia` (`supervisado` | `semi` | `autonomo`) y `max_reintentos`.
2. En Cursor: `/harness-subtareas T-001`. Según el modo, el loop se detiene en g2.1 / g2.2
   esperando que cambies `aprobado_dev: true` en el artefacto correspondiente y relances.
3. `estado/<tarea-id>.md` te dice siempre en qué fase va y qué compuerta está pendiente.

La definición completa de entradas y salidas de cada agente está en `openspec/CONTRATOS-NIVEL2.md`.
