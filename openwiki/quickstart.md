---
type: overview
title: "Empieza aquí: Innovation Tracker (apps/api, packages/contracts, openspec)"
description: Qué es el proyecto, qué existe en código, mapa de páginas y qué leer según la tarea.
verified:
  - by: openwiki/0.5.2
    at: 2026-12-22T20:33:35.812Z
sources:
  - id: openwiki-source-4292db9d44d00e7ab74ca188
    resource: repo://apps/api/src/app.ts
  - id: openwiki-source-a62851a006529d8fbf774ab5
    resource: repo://packages/contracts/package.json
generated: { by: "claude-code", at: "2026-12-22T20:33:35.812Z" }
---

# Innovation Tracker

Tracker de proyectos de innovación: una API (`apps/api`, Express + SQLite) que es la fuente de la verdad, tipos compartidos en `packages/contracts` y la especificación y el harness de agentes en `openspec/`.

El código está en una fase temprana: existen los tipos del contrato, `createApp` y la migración de la tabla `proyectos`. **Todavía no hay endpoints, seed, servidor ni front.** No des por implementado lo que describe `openspec/`.

## Límites

- El repo define la API `/api/innovacion`; los KPIs se calculan en el front.
- Sin autenticación, eventos, colas ni integraciones con terceros. No se encontraron dependencias en código hacia otros repositorios.

## Mapa

| Página | Contenido |
|---|---|
| [API y contratos](api-proyectos.md) | `createApp`, tabla `proyectos`, tipo `Proyecto`, `GET /api/innovacion/proyectos`, riesgos |
| [Operación y harness](operacion-y-harness.md) | Comandos, pruebas, `openspec`, T-001/T-002, contradicciones |

## Si vas a hacer X, lee Y

| Tarea | Lee |
|---|---|
| Implementar ST-003 a ST-010 | [Harness](operacion-y-harness.md) y luego [API](api-proyectos.md) |
| Cambiar la forma de `Proyecto` | [API: para cambiar X](api-proyectos.md#para-cambiar-x-toca-y) |
| Añadir una migración | [API: riesgos](api-proyectos.md#riesgos-no-obvios) |
| Crear el front (T-002) | [Contrato](api-proyectos.md#contrato-de-la-api) y [harness](operacion-y-harness.md) |
| Correr pruebas | [Operación](operacion-y-harness.md#correr-probar-desplegar) |

## Puntos de entrada

- `apps/api/src/app.ts`: `createApp({ dbPath })`.
- `packages/contracts/src/proyectos.ts`: tipos (export `contracts` y `contracts/proyectos`).

`index.md` es el listado que genera OpenWiki; esta página es la entrada de la wiki.
