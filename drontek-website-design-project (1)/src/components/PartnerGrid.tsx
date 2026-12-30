type P = { name: string; abbr: string; url: string };

export function PartnerGrid({ items, size = "md" }: { items: P[]; size?: "md" | "lg" }) {
  return (
    <div className={`grid gap-4 ${size === "lg" ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"}`}>
      {items.map((p) => {
        const inner = (
          <>
            <div className="h-display grid h-24 place-items-center bg-steel-50 text-2xl tracking-wider text-ink-700 transition group-hover:bg-ink-900 group-hover:text-white">{p.abbr}</div>
            <div className="p-3 text-center text-xs font-semibold uppercase tracking-wider text-steel-500">{p.name}</div>
          </>
        );
        return p.url && p.url !== "#" ? (
          <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="card group block transition hover:-translate-y-1 hover:shadow-lg">
            {inner}
          </a>
        ) : (
          <div key={p.name} className="card group">{inner}</div>
        );
      })}
    </div>
  );
}
