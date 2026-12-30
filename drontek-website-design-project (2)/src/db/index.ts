import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/**
 * The database is OPTIONAL on this project – the site is a design preview and
 * works without any backend. Importing this module must therefore never throw,
 * otherwise builds in environments without DATABASE_URL (e.g. Vercel) fail.
 *
 * Connections are created lazily, on first real query.
 */

type Db = ReturnType<typeof drizzle>;

const globalForDb = globalThis as typeof globalThis & {
  __dronetekPool?: Pool;
  __dronetekDb?: Db;
};

/** True when a Postgres connection string is available. */
export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getPool(): Pool {
  if (!isDbConfigured()) throw new Error("DATABASE_URL is not configured");
  if (!globalForDb.__dronetekPool) {
    globalForDb.__dronetekPool = new Pool({ connectionString: process.env.DATABASE_URL });
  }
  return globalForDb.__dronetekPool;
}

export function getDb(): Db {
  if (!globalForDb.__dronetekDb) globalForDb.__dronetekDb = drizzle(getPool());
  return globalForDb.__dronetekDb;
}

function lazy<T extends object>(resolve: () => T): T {
  return new Proxy({} as T, {
    get(_target, prop: string | symbol) {
      const real = resolve() as unknown as Record<string | symbol, unknown>;
      const value = real[prop];
      return typeof value === "function" ? value.bind(real) : value;
    },
  });
}

/** Drizzle client – resolved lazily so importing this file is always safe. */
export const db = lazy<Db>(getDb);

/** Raw pg pool – resolved lazily so importing this file is always safe. */
export const pool = lazy<Pool>(getPool);
