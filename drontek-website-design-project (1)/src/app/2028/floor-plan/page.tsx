import type { Metadata } from "next";
import Link from "next/link";
import { ExpoEmbed } from "@/components/ExpoEmbed";
import { PageHero, Section } from "@/components/ui";
import { IMG } from "@/data/media";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Interactive Floor Plan (ExpoFP)" };

export default function FloorPlanPage() {
  return (
    <>
      <PageHero eyebrow="2028 Edition" title="Interactive floor plan" lead="Find exhibitors, search by product or country, and build your route across the halls and the outdoor area. Powered by ExpoFP." image={IMG.convention} crumbs={[{ label: "2028 Edition", href: "/2028" }, { label: "Floor plan" }]}>
        <a href={SITE.expofpUrl} target="_blank" rel="noreferrer" className="btn btn-primary">Open ExpoFP in new tab ↗</a>
      </PageHero>

      <Section>
        <ExpoEmbed url={SITE.expofpUrl} placeholder={SITE.expofpIsPlaceholder} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ["Search & filter", "Look up any exhibitor, brand, product category or stand number."],
            ["Book your stand", "Exhibitors can view availability and reserve a preferred location with the sales team."],
            ["Plan your route", "Save favourites and generate a walking route for your visit day."],
          ].map(([t, d]) => (
            <div key={t} className="card p-6">
              <h3 className="h-display text-2xl">{t}</h3>
              <p className="mt-2 text-sm text-steel-500">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 border-l-4 border-tek-500 bg-white p-5 text-sm text-steel-500 ring-1 ring-steel-200">
          <strong className="text-ink-900">Integration note:</strong> the plan is embedded via the ExpoFP iframe. To go live, set <code className="bg-steel-100 px-1.5 py-0.5 font-mono text-xs">expofpUrl</code> in <code className="bg-steel-100 px-1.5 py-0.5 font-mono text-xs">src/data/site.ts</code> to your project address (e.g. <em>https://drontek2028.expofp.com</em>). Previous edition? See the <Link href="/2026/exhibitors" className="font-semibold text-tek-600 underline">2026 exhibitor directory</Link>.
        </div>
      </Section>
    </>
  );
}
