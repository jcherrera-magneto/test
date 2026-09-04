---
subtarea_id: ST-002
tarea_id: T-001
veredicto: aprobado
intento: 1
escalar_g3: false
correctitud:
  tests_verdes: true
  lint_ok: true
  manifest_intacto: true
  solo_archivos_objetivo: true
fidelidad:
  - criterio: CA-1
    cumple: true
    evidencia: "Test 'createApp aplica la migración 001 y repetirla no falla': createApp({ dbPath: ':memory:' }) + migrate(db) otra vez; PRAGMA table_info y CHECK en sqlite_master. SQL en apps/api/src/db/migrations/001_proyectos.sql; createApp en apps/api/src/app.ts:5-11; migrate en apps/api/src/db/migrate.ts:8-14."
---
