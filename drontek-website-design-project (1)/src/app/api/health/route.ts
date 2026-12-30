import { sql } from "drizzle-orm";
import { db, isDbConfigured } from "@/db";

export const dynamic = "force-dynamic";

/**
 * Health probe. The database is optional, so the endpoint reports 200 as soon as
 * the server is up and only reports the connection status alongside it.
 */
export async function GET() {
  if (!isDbConfigured()) {
    return Response.json({ ok: true, db: "not-configured", mode: "preview" });
  }
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, db: "connected" });
  } catch {
    return Response.json({ ok: true, db: "unavailable", mode: "preview" });
  }
}
