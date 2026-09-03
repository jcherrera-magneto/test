import Database from "better-sqlite3";

export function openDb(dbPath: string): Database.Database {
  return new Database(dbPath);
}
