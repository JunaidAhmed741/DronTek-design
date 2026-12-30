"use client";

import { useState } from "react";

/** ExpoFP interactive floor-plan embed (iframe) with a safe fallback link. */
export function ExpoEmbed({ url, placeholder = false }: { url: string; placeholder?: boolean }) {
  const [load, setLoad] = useState(false);
  return (
    <div className="overflow-hidden bg-ink-900 shadow-2xl shadow-ink-900/30 ring-1 ring-ink-900/20">
      <div className="flex items-center justify-between gap-3 bg-ink-950 px-4 py-2.5 text-xs text-steel-300">
        <span className="flex items-center gap-2 font-semibold uppercase tracking-widest">
          <span className="h-2 w-2 rounded-full bg-emerald-400" /> ExpoFP · Interactive floor plan {placeholder && <span className="text-tek-400">(demo project)</span>}
        </span>
        <a href={url} target="_blank" rel="noreferrer" className="font-semibold uppercase tracking-widest text-tek-400 hover:text-white">
          Open full screen ↗
        </a>
      </div>
      <div className="relative h-[70vh] min-h-[460px] bg-ink-800">
        {load ? (
          <iframe src={url} title="DronTek Romania 2028 interactive floor plan" className="h-full w-full bg-white" loading="lazy" allow="fullscreen" />
        ) : (
          <div className="bg-grid absolute inset-0 grid place-items-center text-center text-white">
            <div className="max-w-md px-6">
              <svg className="mx-auto mb-5 h-14 w-14 text-tek-500" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 10l13-5 14 5 13-5v33l-13 5-14-5-13 5z" />
                <path d="M17 5v33M31 10v33" />
              </svg>
              <h3 className="h-display text-3xl">Explore the floor plan</h3>
              <p className="mt-2 text-sm text-steel-300">Search exhibitors, find stands and plan your route. The plan is hosted by ExpoFP and loads on request.</p>
              <button onClick={() => setLoad(true)} className="btn btn-primary mt-6">Load interactive plan</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
