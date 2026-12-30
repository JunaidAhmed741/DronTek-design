"use client";

import { useState } from "react";

type Kind = "contact" | "visitor" | "exhibitor" | "press";

const TOPICS = ["General enquiry", "Conference / speaking", "Sponsorship", "Media & press", "Partnerships", "Archive content request"];

/**
 * Preview-only form. This project is deployed as a design preview without a
 * backend, so submitting validates the form and shows a confirmation locally
 * rather than pretending to persist a request.
 */
export function InquiryForm({
  kind = "contact",
  submitLabel = "Send message",
  dark = false,
}: {
  kind?: Kind;
  submitLabel?: string;
  dark?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className={`p-8 text-center ${dark ? "bg-white/5 text-white" : "bg-emerald-50 text-emerald-900"}`} role="status">
        <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white">✓</div>
        <p className="text-lg font-semibold">Preview form submitted.</p>
        <p className="mt-1 text-sm opacity-80">This design preview has no backend, so the request was not stored or emailed.</p>
        <p className="mx-auto mt-4 max-w-sm border-l-2 border-amber-500 bg-amber-50 px-4 py-3 text-left text-xs text-amber-900">
          To collect enquiries later, connect this form to your preferred form service or API route.
        </p>
        <button onClick={() => setSubmitted(false)} className="mt-5 text-sm font-semibold underline">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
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
      <div className="sm:col-span-2">
        <button className="btn btn-primary">{submitLabel}</button>
        <p className="mt-3 text-xs text-steel-400">Design preview: this form does not send data to a server.</p>
      </div>
    </form>
  );
}
