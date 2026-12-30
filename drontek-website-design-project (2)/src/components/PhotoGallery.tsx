"use client";

import { useCallback, useEffect, useState } from "react";
import { GALLERY, px } from "@/data/media";

const CATS = ["All", "Exhibition", "Live demos", "Conference", "Delegations"] as const;

export function PhotoGallery() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = GALLERY.filter((g) => cat === "All" || g.category === cat);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open !== null ? items[open] : null;

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {CATS.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest transition ${cat === c ? "bg-tek-500 text-white" : "bg-white text-ink-700 ring-1 ring-steel-200 hover:bg-steel-100"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {items.map((g, i) => (
          <button key={g.id + cat} onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden bg-ink-900 text-left" aria-label={`Open photo: ${g.caption}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={px(g.id, g.ratio === "tall" ? 800 : 900, g.ratio === "tall" ? 1100 : g.ratio === "square" ? 900 : 600)}
              alt={g.caption}
              loading="lazy"
              className="w-full transition duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-ink-950/85 via-transparent to-transparent p-4 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              <span>
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-tek-400">{g.category}</span>
                <span className="text-sm font-medium text-white">{g.caption}</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-ink-950/95 backdrop-blur" role="dialog" aria-modal="true" aria-label="Photo viewer">
          <div className="flex items-center justify-between px-5 py-4 text-white">
            <span className="text-xs font-semibold uppercase tracking-widest text-steel-300">
              {(open ?? 0) + 1} / {items.length} · {current.category}
            </span>
            <button onClick={close} className="grid h-10 w-10 place-items-center hover:bg-white/10" aria-label="Close">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 5l14 14M19 5 5 19" /></svg>
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4" onClick={close}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={px(current.id, 1800, 1200)} alt={current.caption} className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 top-1/2 grid h-14 w-12 -translate-y-1/2 place-items-center bg-black/50 text-white hover:bg-tek-500" aria-label="Previous photo">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 top-1/2 grid h-14 w-12 -translate-y-1/2 place-items-center bg-black/50 text-white hover:bg-tek-500" aria-label="Next photo">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
          <p className="px-5 py-4 text-center text-sm text-steel-200">{current.caption}</p>
        </div>
      )}
    </div>
  );
}
