"use client";

import { useEffect, useState } from "react";
import { Flipbook } from "./Flipbook";

type Pub = { id: string; title: string; desc: string; src: string };

/** Flip-book with a publication switcher (catalogue / report / brochure). */
export function PublicationViewer({ items }: { items: Pub[] }) {
  const [active, setActive] = useState(items[0].id);

  // Keep the shareable ?pub=catalogue|report|brochure link working without
  // making the page a server-rendered dynamic route.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("pub");
    if (requested && items.some((i) => i.id === requested)) setActive(requested);
  }, [items]);

  const pub = items.find((i) => i.id === active) ?? items[0];

  return (
    <div>
      {items.length > 1 && (
        <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Publications">
          {items.map((i) => (
            <button
              key={i.id}
              role="tab"
              aria-selected={i.id === active}
              onClick={() => setActive(i.id)}
              className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-widest transition ${i.id === active ? "bg-ink-900 text-white" : "bg-white text-ink-700 ring-1 ring-steel-200 hover:bg-steel-100"}`}
            >
              {i.title}
            </button>
          ))}
        </div>
      )}
      <div className="shadow-2xl shadow-ink-900/30 ring-1 ring-ink-900/20">
        <Flipbook key={pub.id} src={pub.src} title={pub.title} downloadName={`${pub.id}.pdf`} />
      </div>
      <div className="mt-4 flex flex-col justify-between gap-2 text-sm text-steel-500 sm:flex-row sm:items-center">
        <p>{pub.desc}</p>
        <p className="text-xs">Tip: drag a page corner, use ← → keys, or open thumbnails to jump.</p>
      </div>
    </div>
  );
}
