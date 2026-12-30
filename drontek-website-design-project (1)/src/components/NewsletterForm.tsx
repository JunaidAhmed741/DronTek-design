"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const r = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setState("ok");
      setMsg(j.mode === "preview" || j.stored === false ? "Subscribed – preview mode, not stored." : "You're on the list. Thank you!");
      setEmail("");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          aria-label="Email address"
          className="min-w-0 flex-1 border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-steel-500 focus:border-tek-500"
        />
        <button disabled={state === "loading"} className="bg-tek-500 px-5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-tek-600 disabled:opacity-60">
          {state === "loading" ? "…" : "Join"}
        </button>
      </div>
      {state !== "idle" && state !== "loading" && (
        <p role="status" className={`mt-2 text-xs ${state === "ok" ? "text-emerald-400" : "text-red-400"}`}>{msg}</p>
      )}
    </form>
  );
}
