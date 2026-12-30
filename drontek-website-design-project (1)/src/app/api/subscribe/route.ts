import { NextResponse } from "next/server";
import { db, isDbConfigured } from "@/db";
import { subscribers } from "@/db/schema";
import { ensureTables } from "@/db/ensure";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let email = "";
  try {
    const body = await req.json();
    email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 160) : "";
  } catch {
    /* ignore */
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  // Design-preview deployment: no database configured, accept and acknowledge.
  if (!isDbConfigured()) {
    return NextResponse.json({ ok: true, stored: false, mode: "preview" });
  }

  try {
    await ensureTables();
    await db.insert(subscribers).values({ email }).onConflictDoNothing();
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("subscribe failed", e);
    return NextResponse.json({ error: "Subscription failed. Please try again later." }, { status: 500 });
  }
}
