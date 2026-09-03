CREATE TABLE IF NOT EXISTS proyectos (
  id             TEXT PRIMARY KEY,
  nombre         TEXT NOT NULL,
  area           TEXT NOT NULL,
  dias_delta     INTEGER NOT NULL,
  paso_numero    INTEGER NOT NULL CHECK (paso_numero BETWEEN 1 AND 5),
  avance         INTEGER NOT NULL CHECK (avance BETWEEN 0 AND 100),
  fecha_meta     TEXT NOT NULL,
  resp_nombre    TEXT NOT NULL,
  resp_iniciales TEXT NOT NULL
);
