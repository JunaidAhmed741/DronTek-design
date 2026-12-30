import type { Metadata } from "next";
import Link from "next/link";
import { PublicationViewer } from "@/components/PublicationViewer";
import { PageHero, Section, SectionHead, Stat } from "@/components/ui";
import { IMG } from "@/data/media";
import { PUBLICATIONS_2026, STATS_2026 } from "@/data/site";

export const metadata: Metadata = { title: "2026 Post-Show Report" };

const bars = [
  ["Romania", 38], ["United States", 12], ["Germany", 9], ["South Korea", 7], ["Türkiye", 7], ["France", 6], ["Other", 21],
] as const;

export default function ReportPage() {
  const report = PUBLICATIONS_2026.filter((p) => p.id === "report");
  return (
    <>
      <PageHero eyebrow="2026 archive" title="Post-show report" lead="Facts, figures and key takeaways from the tenth edition of the exhibition." image={IMG.auditorium} crumbs={[{ label: "2026 Archive", href: "/2026" }, { label: "Report" }]} />

      <Section>
        <SectionHead eyebrow="At a glance" title="The numbers" />
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-3">
          {STATS_2026.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Exhibitors" title="Where they came from" light />
            <p className="mb-6 text-sm text-steel-300">Share of exhibiting companies by country (illustrative placeholder values).</p>
            <div className="space-y-3">
              {bars.map(([c, v]) => (
                <div key={c} className="grid grid-cols-[110px_1fr_40px] items-center gap-3 text-sm">
                  <span className="text-steel-200">{c}</span>
                  <div className="h-3 bg-white/10"><div className="h-full bg-tek-500" style={{ width: `${v * 2.4}%` }} /></div>
                  <span className="text-right font-mono text-tek-400">{v}%</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHead eyebrow="Key takeaways" title="What we learned" light />
            <ul className="space-y-4 text-steel-200">
              {[
                "Unmanned systems were the most-visited theme across all three days.",
                "Counter-UAS and layered air defence generated the highest volume of delegation meetings.",
                "Local assembly and industrial cooperation announcements underscored Romania's growing role.",
                "Outdoor static display and live flights remain the biggest draw for the public day.",
              ].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-4 flex-none bg-tek-500" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Full report" title="Read the report" lead="Flip through the post-show report below, or download the PDF." />
        <PublicationViewer items={report} />
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/2026/catalogue" className="btn btn-dark">Open catalogue</Link>
          <Link href="/2028/exhibit" className="btn btn-primary">Exhibit in 2028</Link>
        </div>
      </Section>
    </>
  );
}
