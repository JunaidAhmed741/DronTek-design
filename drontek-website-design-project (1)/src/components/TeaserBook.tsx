import { LogoMark } from "./Logo";

function PageLines({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex h-full flex-col gap-2 p-5 ${dark ? "text-white" : "text-ink-900"}`}>
      <div className="h-2 w-16 bg-tek-500" />
      <div className={`h-4 w-3/4 ${dark ? "bg-white/80" : "bg-ink-900"}`} />
      <div className={`mt-2 aspect-[16/10] w-full ${dark ? "bg-white/10" : "bg-ink-800"} bg-grid`} />
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className={`h-1.5 ${dark ? "bg-white/25" : "bg-steel-200"}`} style={{ width: `${95 - ((i * 13) % 40)}%` }} />
      ))}
    </div>
  );
}

/** Decorative CSS-only page-turn teaser for the catalogue promo. */
export function TeaserBook() {
  return (
    <div className="teaser-book mx-auto aspect-[4/2.9] w-full max-w-xl" aria-hidden="true">
      <div className="teaser-spine">
        {/* left static page */}
        <div className="absolute left-0 top-0 h-full w-1/2 bg-white shadow-2xl shadow-black/40">
          <PageLines />
        </div>
        {/* right static (bottom) page */}
        <div className="absolute left-1/2 top-0 h-full w-1/2 bg-steel-50 shadow-2xl shadow-black/40">
          <PageLines />
        </div>
        {[3, 2, 1].map((z, i) => (
          <div key={i} className="teaser-leaf" style={{ ["--z" as string]: `${z}px` }}>
            <div className="bg-white shadow-lg shadow-black/30">
              {i === 0 ? (
                <div className="relative flex h-full flex-col items-center justify-center gap-4 bg-ink-950 text-white bg-grid">
                  <LogoMark size={64} spin />
                  <div className="h-display text-2xl">2026 Catalogue</div>
                  <div className="h-1 w-12 bg-tek-500" />
                </div>
              ) : (
                <PageLines />
              )}
            </div>
            <div className="back bg-steel-100 shadow-lg shadow-black/30">
              <PageLines dark={i === 1} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
