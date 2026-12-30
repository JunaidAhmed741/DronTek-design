import type { Metadata } from "next";
import Link from "next/link";
import { PublicationViewer } from "@/components/PublicationViewer";
import { Check, PageHero, Section } from "@/components/ui";
import { IMG } from "@/data/media";
import { PUBLICATIONS_2026 } from "@/data/site";

export const metadata: Metadata = { title: "2026 Flip Catalogue" };

export default async function CataloguePage({ searchParams }: { searchParams: Promise<{ pub?: string }> }) {
  const { pub } = await searchParams;
  return (
    <>
      <PageHero eyebrow="2026 archive" title="Official flip catalogue" lead="The complete 2026 catalogue as an interactive page-turning publication. Zoom into exhibitor profiles, jump with thumbnails or download the PDF." image={IMG.techWeek} crumbs={[{ label: "2026 Archive", href: "/2026" }, { label: "Catalogue" }]} />

      <Section className="!pt-10">
        <PublicationViewer items={PUBLICATIONS_2026} initial={pub} />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="card p-7">
            <h2 className="h-display text-3xl">How to use the viewer</h2>
            <ul className="mt-4 grid gap-3 text-sm text-ink-700 sm:grid-cols-2">
              <Check>Drag a page corner or click the edges to turn pages</Check>
              <Check>Use the ← / → arrow keys on desktop</Check>
              <Check>Open thumbnails to jump to any page</Check>
              <Check>Type a page number in the toolbar to go there</Check>
              <Check>Zoom in and scroll to read small print</Check>
              <Check>Switch to single-page mode on small screens</Check>
            </ul>
          </div>
          <div className="bg-ink-900 p-7 text-white">
            <h2 className="h-display text-3xl text-tek-400">Using your own PDF</h2>
            <p className="mt-3 text-sm leading-relaxed text-steel-300">
              The viewer renders any PDF lazily, page by page, so even a 500+ page catalogue opens instantly. Drop the file into <code className="bg-white/10 px-1.5 py-0.5 font-mono text-xs">public/pdf/</code> and update the path in <code className="bg-white/10 px-1.5 py-0.5 font-mono text-xs">PUBLICATIONS_2026</code> (<code className="font-mono text-xs">src/data/site.ts</code>). The sample files shown here are placeholders.
            </p>
            <Link href="/2026/exhibitors" className="btn btn-primary mt-6">Search exhibitors instead</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
