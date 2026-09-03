import express, { type Express } from "express";
import { openDb } from "./db/connection";
import { migrate } from "./db/migrate";

export function createApp({ dbPath }: { dbPath: string }): Express {
  const app = express();
  const db = openDb(dbPath);
  migrate(db);
  app.locals.db = db;
  return app;
}
