import { getPool, isDbConfigured } from "./index";

let ready: Promise<void> | null = null;

/**
 * Idempotently creates the tables so the app works even on a fresh database.
 * No-op when no database is configured (design-preview deployments).
 */
export function ensureTables(): Promise<void> {
  if (!isDbConfigured()) return Promise.resolve();
  if (!ready) {
    ready = (async () => {
      await getPool().query(`
        CREATE TABLE IF NOT EXISTS inquiries (
          id serial PRIMARY KEY,
          kind text NOT NULL DEFAULT 'contact',
          name text NOT NULL,
          email text NOT NULL,
          company text,
          country text,
          phone text,
          topic text,
          stand_size integer,
          message text,
          created_at timestamp NOT NULL DEFAULT now()
        );
        CREATE TABLE IF NOT EXISTS subscribers (
          id serial PRIMARY KEY,
          email text NOT NULL UNIQUE,
          created_at timestamp NOT NULL DEFAULT now()
        );
      `);
    })().catch((e) => {
      ready = null;
      throw e;
    });
  }
  return ready;
}
