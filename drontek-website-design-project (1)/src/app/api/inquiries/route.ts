import { NextResponse } from "next/server";
import { db, isDbConfigured } from "@/db";
import { inquiries } from "@/db/schema";
import { ensureTables } from "@/db/ensure";

export const dynamic = "force-dynamic";

const KINDS = ["contact", "visitor", "exhibitor", "press"];
const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // honeypot
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const kind = KINDS.includes(clean(body.kind, 20)) ? clean(body.kind, 20) : "contact";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please provide your name and a valid email address." }, { status: 400 });
  }
  const standSize = Number(body.standSize);

  // Design-preview deployment: no database configured, accept and acknowledge.
  if (!isDbConfigured()) {
    return NextResponse.json({ ok: true, stored: false, mode: "preview" });
  }

  try {
    await ensureTables();
    await db.insert(inquiries).values({
      kind,
      name,
      email,
      company: clean(body.company, 160) || null,
      country: clean(body.country, 80) || null,
      phone: clean(body.phone, 40) || null,
      topic: clean(body.topic, 80) || null,
      standSize: Number.isFinite(standSize) && standSize > 0 ? Math.round(standSize) : null,
      message: clean(body.message, 4000) || null,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("inquiry insert failed", e);
    return NextResponse.json({ error: "We could not save your message right now. Please email us directly." }, { status: 500 });
  }
}
