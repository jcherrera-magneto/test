import { expect, test } from "vitest";

const COLUMNAS_001 = [
  "id",
  "nombre",
  "area",
  "dias_delta",
  "paso_numero",
  "avance",
  "fecha_meta",
  "resp_nombre",
  "resp_iniciales",
] as const;

test("createApp aplica la migración 001 y repetirla no falla", async () => {
  const { createApp } = await import("./app");
  const { migrate } = await import("./db/migrate");

  const app = createApp({ dbPath: ":memory:" });
  const db = app.locals.db;

  expect(() => migrate(db)).not.toThrow();

  const columnas = (
    db.prepare("PRAGMA table_info(proyectos)").all() as { name: string }[]
  ).map((col) => col.name);
  expect(columnas).toEqual([...COLUMNAS_001]);

  const { sql } = db
    .prepare(
      "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'proyectos'",
    )
    .get() as { sql: string };
  expect(sql).toMatch(/CHECK \(paso_numero BETWEEN 1 AND 5\)/);
  expect(sql).toMatch(/CHECK \(avance BETWEEN 0 AND 100\)/);
});
