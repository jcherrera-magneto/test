---
id: proyectos-api
version: 1
owner: apps/api (fuente de la verdad)
estado: vigente          # lo implementa T-001; lo consume T-002
tipos: packages/contracts/src/proyectos.ts
---
# Contrato · API de proyectos de innovación

Base: `/api/innovacion`. Respuestas JSON, `Content-Type: application/json`.

## Tipos (packages/contracts/src/proyectos.ts)

```ts
export type EstadoProyecto = "en_tiempo" | "en_riesgo" | "atrasado";
export type PasoNombre = "Idea" | "Validación" | "Prototipo" | "Piloto" | "Escalado";

export interface Proyecto {
  id: string;
  nombre: string;
  area: string;
  estado: EstadoProyecto;          // derivado (ver regla)
  dias_delta: number;              // >0 adelantado, <0 atrasado, respecto a fecha_meta
  paso_actual: { numero: 1 | 2 | 3 | 4 | 5; nombre: PasoNombre };
  avance: number;                  // entero 0..100
  fecha_meta: string;              // ISO date "YYYY-MM-DD"
  responsable: { nombre: string; iniciales: string };
}

export interface ProyectosResponse {
  periodo: string;                 // ej. "Q3 2026"
  proyectos: Proyecto[];
}

export interface ErrorResponse { error: string }
```

## GET-proyectos

`GET /api/innovacion/proyectos` → `200 ProyectosResponse`

- `periodo` viene de config (`PERIODO_ACTUAL`, default `"Q3 2026"`).
- Orden: `fecha_meta` ascendente, desempate por `nombre`.
- `paso_actual.nombre` se deriva de `numero` con la tabla fija 1 Idea · 2 Validación · 3 Prototipo · 4 Piloto · 5 Escalado.

### Regla de derivación de `estado` (service, no SQL)
- `dias_delta >= 0` → `en_tiempo`
- `-5 <= dias_delta < 0` → `en_riesgo`
- `dias_delta < -5` → `atrasado`

### Errores
- Fallo de DB u otro no controlado → `500 { error: "No se pudieron cargar los proyectos" }`.

## Esquema SQLite (migración 001)

```sql
CREATE TABLE proyectos (
  id            TEXT PRIMARY KEY,
  nombre        TEXT NOT NULL,
  area          TEXT NOT NULL,
  dias_delta    INTEGER NOT NULL,
  paso_numero   INTEGER NOT NULL CHECK (paso_numero BETWEEN 1 AND 5),
  avance        INTEGER NOT NULL CHECK (avance BETWEEN 0 AND 100),
  fecha_meta    TEXT NOT NULL,
  resp_nombre   TEXT NOT NULL,
  resp_iniciales TEXT NOT NULL
);
```

## Seed (6 proyectos, tomados del mockup)

| id  | nombre                  | area          | dias_delta | paso | avance | fecha_meta | responsable          |
|-----|-------------------------|---------------|------------|------|--------|------------|----------------------|
| p1  | Reciclaje inteligente   | Sostenibilidad| 4          | 3    | 60     | 2026-09-30 | Ana López · AL       |
| p2  | Asistente IA interno    | Productividad | -2         | 2    | 45     | 2026-09-20 | Juan Mora · JM       |
| p3  | Pagos QR B2B            | Fintech       | -8         | 4    | 70     | 2026-09-10 | Sofía Ruiz · SR      |
| p4  | Onboarding gamificado   | Talento       | 1          | 3    | 55     | 2026-10-15 | Ana López · AL       |
| p5  | Logística predictiva    | Operaciones   | 0          | 2    | 30     | 2026-10-05 | Luis Peña · LP       |
| p6  | Portal de aliados       | Alianzas      | 3          | 4    | 85     | 2026-10-25 | Juan Mora · JM       |

## KPIs del portafolio (derivados en front, el back NO los envía)
- `en_tiempo`, `en_riesgo`, `atrasados`: conteo por `estado`.
- `avance_global`: promedio de `avance`, redondeado a entero; lista vacía → 0.
