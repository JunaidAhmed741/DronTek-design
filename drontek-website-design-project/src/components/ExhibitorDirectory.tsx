"use client";

import { useMemo, useState } from "react";
import { EXHIBITORS, flag } from "@/data/exhibitors";

export function ExhibitorDirectory() {
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("All");
  const [view, setView] = useState<"country" | "az">("country");

  const countries = useMemo(() => ["All", ...Array.from(new Set(EXHIBITORS.map((e) => e.country))).sort()], []);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return EXHIBITORS.filter(
      (e) => (country === "All" || e.country === country) && (!s || e.name.toLowerCase().includes(s) || e.stand.toLowerCase().includes(s) || e.sector.toLowerCase().includes(s)),
    );
  }, [q, country]);

  const groups = useMemo(() => {
    const m = new Map<string, typeof list>();
    const key = (e: (typeof list)[number]) => (view === "country" ? e.country : e.name[0].toUpperCase());
    [...list]
      .sort((a, b) => (view === "az" ? a.name.localeCompare(b.name) : a.country.localeCompare(b.country) || a.name.localeCompare(b.name)))
      .forEach((e) => m.set(key(e), [...(m.get(key(e)) ?? []), e]));
    return [...m.entries()];
  }, [list, view]);

  return (
    <div>
      <div className="mb-8 grid gap-3 bg-white p-4 ring-1 ring-steel-200 md:grid-cols-[1fr_240px_auto]">
        <div className="relative">
          <svg className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.5-4.5" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search exhibitor, sector or stand…" aria-label="Search exhibitors" className="field !pl-10" />
        </div>
        <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Filter by country" className="field">
          {countries.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <div className="flex">
          {(["country", "az"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} className={`px-4 text-xs font-semibold uppercase tracking-widest ${view === v ? "bg-ink-900 text-white" : "bg-steel-100 text-ink-700 hover:bg-steel-200"}`}>
              {v === "country" ? "By country" : "A–Z"}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-6 text-sm text-steel-500" aria-live="polite">
        Showing <strong className="text-ink-900">{list.length}</strong> of {EXHIBITORS.length} sample exhibitors
      </p>

      {groups.length === 0 && <p className="bg-white p-10 text-center text-steel-500 ring-1 ring-steel-200">No exhibitors match your search.</p>}

      <div className="space-y-8">
        {groups.map(([g, rows]) => (
          <section key={g}>
            <h3 className="h-display mb-3 flex items-center gap-3 border-b-2 border-ink-900 pb-2 text-2xl">
              {view === "country" && <span className="text-2xl normal-case" aria-hidden="true">{flag(rows[0].code)}</span>}
              {g}
              <span className="ml-auto text-xs font-semibold tracking-widest text-steel-400">{rows.length}</span>
            </h3>
            <div className="overflow-hidden bg-white ring-1 ring-steel-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-steel-100 text-[11px] uppercase tracking-widest text-steel-500">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Exhibitor</th>
                    <th className="hidden px-4 py-2.5 font-semibold sm:table-cell">Sector</th>
                    {view === "az" && <th className="hidden px-4 py-2.5 font-semibold md:table-cell">Country</th>}
                    <th className="px-4 py-2.5 text-right font-semibold">Stand</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-steel-100">
                  {rows.map((e) => (
                    <tr key={e.name + e.stand} className="hover:bg-steel-50">
                      <td className="px-4 py-3 font-semibold text-ink-900">{e.name}</td>
                      <td className="hidden px-4 py-3 text-steel-500 sm:table-cell">{e.sector}</td>
                      {view === "az" && <td className="hidden px-4 py-3 text-steel-500 md:table-cell">{flag(e.code)} {e.country}</td>}
                      <td className="px-4 py-3 text-right font-mono text-xs font-semibold text-tek-600">{e.stand}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
