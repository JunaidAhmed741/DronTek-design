"use client";

import { useState } from "react";

/** Preview-only newsletter form; no network request is made. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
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
        <button className="bg-tek-500 px-5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-tek-600">Join</button>
      </div>
      {subscribed && (
        <p role="status" className="mt-2 text-xs text-amber-300">Preview mode: subscription not stored.</p>
      )}
    </form>
  );
}
