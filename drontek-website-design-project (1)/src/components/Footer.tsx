import Link from "next/link";
import { SITE } from "@/data/site";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";

const cols = [
  {
    title: "2028 Edition",
    links: [
      ["Overview & Programme", "/2028"],
      ["Visit", "/2028/visit"],
      ["Exhibit", "/2028/exhibit"],
      ["Floor plan", "/2028/floor-plan"],
      ["Exhibitor logistics", "/2028/logistics"],
      ["Venue & travel", "/2028/venue"],
    ],
  },
  {
    title: "2026 Archive",
    links: [
      ["Edition overview", "/2026"],
      ["Flip catalogue", "/2026/catalogue"],
      ["Exhibitor directory", "/2026/exhibitors"],
      ["Photo gallery", "/2026/gallery"],
      ["Aftermovies", "/2026/videos"],
      ["Post-show report", "/2026/report"],
    ],
  },
  {
    title: "Organisation",
    links: [
      ["About DronTek", "/about"],
      ["Partners", "/partners"],
      ["News", "/news"],
      ["Contact", "/contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-steel-300">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="wrap relative grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light size={44} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel-400">{SITE.tagline}. {SITE.dates}, {SITE.venue}, {SITE.city}.</p>
          <div className="mt-6 max-w-sm">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-white">Event updates</p>
            <NewsletterForm />
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-tek-400">{c.title}</h3>
            <ul className="space-y-2.5 text-sm">
              {c.links.map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="transition hover:text-white">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-col items-start justify-between gap-3 py-6 text-xs text-steel-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved. Archive content courtesy of <a className="underline hover:text-white" href={SITE.legacyUrl} target="_blank" rel="noreferrer">BSDA.ro</a>.</span>
          <span className="flex gap-5">
            <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-white">{SITE.phone}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
