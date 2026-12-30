"use client";

import { useState } from "react";

type Kind = "contact" | "visitor" | "exhibitor" | "press";

const TOPICS = ["General enquiry", "Conference / speaking", "Sponsorship", "Media & press", "Partnerships", "Archive content request"];

export function InquiryForm({
  kind = "contact",
  submitLabel = "Send message",
  dark = false,
}: {
  kind?: Kind;
  submitLabel?: string;
  dark?: boolean;
}) {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("loading");
    try {
      const r = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, kind }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Error");
      setPreview(Boolean(j.mode === "preview" || j.stored === false));
      setState("ok");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "ok") {
    return (
      <div className={`p-8 text-center ${dark ? "bg-white/5 text-white" : "bg-emerald-50 text-emerald-900"}`} role="status">
        <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white">✓</div>
        <p className="text-lg font-semibold">Thank you – your request has been received.</p>
        <p className="mt-1 text-sm opacity-80">Our team will reply within two working days.</p>
        {preview && (
          <p className="mx-auto mt-4 max-w-sm border-l-2 border-amber-500 bg-amber-50 px-4 py-3 text-left text-xs text-amber-900">
            Design preview: no database is connected, so this submission was not stored. Add <code className="font-mono">DATABASE_URL</code> to persist enquiries.
          </p>
        )}
        <button onClick={() => setState("idle")} className="mt-5 text-sm font-semibold underline">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div>
        <label className="label" htmlFor={`${kind}-name`}>Full name *</label>
        <input id={`${kind}-name`} name="name" required className="field" autoComplete="name" />
      </div>
      <div>
        <label className="label" htmlFor={`${kind}-email`}>Email *</label>
        <input id={`${kind}-email`} name="email" type="email" required className="field" autoComplete="email" />
      </div>
      <div>
        <label className="label" htmlFor={`${kind}-company`}>Company / organisation</label>
        <input id={`${kind}-company`} name="company" className="field" autoComplete="organization" />
      </div>
      <div>
        <label className="label" htmlFor={`${kind}-country`}>Country</label>
        <input id={`${kind}-country`} name="country" className="field" autoComplete="country-name" />
      </div>
      <div>
        <label className="label" htmlFor={`${kind}-phone`}>Phone</label>
        <input id={`${kind}-phone`} name="phone" type="tel" className="field" autoComplete="tel" />
      </div>
      {kind === "exhibitor" ? (
        <div>
          <label className="label" htmlFor="exh-size">Required stand area (m²)</label>
          <input id="exh-size" name="standSize" type="number" min={6} step={1} placeholder="e.g. 36" className="field" />
        </div>
      ) : kind === "visitor" ? (
        <div>
          <label className="label" htmlFor="vis-topic">Visitor type</label>
          <select id="vis-topic" name="topic" className="field">
            <option>Trade visitor</option>
            <option>Official / military delegation</option>
            <option>Press / media</option>
            <option>Student / academic</option>
          </select>
        </div>
      ) : (
        <div>
          <label className="label" htmlFor="c-topic">Topic</label>
          <select id="c-topic" name="topic" className="field">
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      )}
      <div className="sm:col-span-2">
        <label className="label" htmlFor={`${kind}-msg`}>{kind === "exhibitor" ? "Products & requirements" : "Message"}</label>
        <textarea id={`${kind}-msg`} name="message" rows={5} className="field" />
      </div>
      {state === "error" && <p className="text-sm text-red-600 sm:col-span-2" role="alert">{error}</p>}
      <div className="sm:col-span-2">
        <button disabled={state === "loading"} className="btn btn-primary disabled:opacity-60">
          {state === "loading" ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
