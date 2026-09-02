---
id: proyectos-api
version: 1
owner: back (fuente de la verdad)
estado: propuesto   # el back lo implementará después; el front mockea contra esto
---
# Contrato · API de proyectos de innovación

Base: `/api/innovacion`

## GET-proyectos

`GET /api/innovacion/proyectos`

Respuesta `200`:

```json
{
  "periodo": "Q3 2026",
  "proyectos": [ Proyecto, ... ]
}
```

### Proyecto

| campo            | tipo                                   | notas                                   |
|------------------|----------------------------------------|-----------------------------------------|
| id               | string                                 |                                         |
| nombre           | string                                 | ej. "Reciclaje inteligente"             |
| area             | string                                 | ej. "Sostenibilidad"                    |
| estado           | "en_tiempo" \| "en_riesgo" \| "atrasado" | derivado en back                      |
| dias_delta       | number                                 | positivo = adelantado, negativo = atrasado |
| paso_actual      | { numero: 1..5, nombre: PasoNombre }   |                                         |
| avance           | number 0..100                          | entero                                  |
| fecha_meta       | string ISO date                        | del paso actual                         |
| responsable      | { nombre: string, iniciales: string }  |                                         |

`PasoNombre = "Idea" | "Validación" | "Prototipo" | "Piloto" | "Escalado"`

Orden de la lista: la del back; el front **no reordena**.

### Errores
- `500` → `{ "error": string }`. El front muestra estado de error, no lista vacía.

## KPIs del portafolio (derivados en front, no los envía el back)

- `en_tiempo`, `en_riesgo`, `atrasados`: conteo de proyectos por `estado`.
- `avance_global`: promedio aritmético de `avance`, redondeado a entero. Lista vacía → 0.
