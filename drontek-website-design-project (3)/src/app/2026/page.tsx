import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, Photo, Section, SectionHead, Stat } from "@/components/ui";
import { IMG } from "@/data/media";
import { STATS_2026 } from "@/data/site";

export const metadata: Metadata = { title: "2026 Edition Archive" };

const tiles = [
  { href: "/2026/catalogue", t: "Flip catalogue", d: "Page through the full 500+ page official catalogue.", img: IMG.techWeek },
  { href: "/2026/exhibitors", t: "Exhibitor directory", d: "Every exhibitor by country, sector and stand.", img: IMG.machinery },
  { href: "/2026/gallery", t: "Photo gallery", d: "Exhibition, live demos, conference and delegations.", img: IMG.formation },
  { href: "/2026/videos", t: "Aftermovies", d: "Official films on YouTube and Vimeo.", img: IMG.akinci },
  { href: "/2026/report", t: "Post-show report", d: "Statistics, highlights and key takeaways.", img: IMG.auditorium },
];

export default function Archive2026() {
  return (
    <>
      <PageHero eyebrow="Previous edition" title="2026 archive" lead="The tenth edition – marking 20 years since the launch of the event – brought the Black Sea region's defence, aerospace and security community together. Relive it here." image={IMG.smoke} crumbs={[{ label: "2026 Archive" }]}>
        <Link href="/2026/catalogue" className="btn btn-primary">Open catalogue</Link>
        <Link href="/2026/videos" className="btn btn-ghost">Watch aftermovie</Link>
      </PageHero>

      <Section>
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-3">
          {STATS_2026.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHead eyebrow="Edition resources" title="Everything from 2026" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tiles.map((t, i) => (
            <Link key={t.href} href={t.href} className={`group relative isolate flex min-h-[280px] flex-col justify-end overflow-hidden p-7 text-white ${i === 0 ? "lg:col-span-2" : ""}`}>
              <Photo id={t.img} w={1000} h={640} className="absolute inset-0 -z-20 h-full w-full transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/10" />
              <h3 className="h-display text-4xl">{t.t}</h3>
              <p className="mt-1 text-sm text-steel-200">{t.d}</p>
              <span className="absolute right-6 top-6 grid h-10 w-10 place-items-center bg-tek-500 transition group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Highlights" title="What made 2026 stand out" />
            <ul className="space-y-5">
              {[
                ["Record international participation", "650+ exhibiting companies from 36 countries and 7 national pavilions."],
                ["UAS and counter-drone focus", "More than 100 companies presented unmanned aircraft, counter-drone solutions and AI-based applications."],
                ["Delegations at the highest level", "Official visits by military delegations from over 30 countries, led by chiefs of defence."],
                ["Integrated air & missile defence", "Layered air-defence, electronic warfare and C2 deployable solutions drew intense interest."],
              ].map(([t, d]) => (
                <li key={t} className="border-l-2 border-tek-500 pl-5">
                  <h3 className="font-semibold text-ink-900">{t}</h3>
                  <p className="mt-1 text-sm text-steel-500">{d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Photo id={IMG.akinci2} w={600} h={800} className="row-span-2 h-full w-full" />
            <Photo id={IMG.typhoon} w={600} h={400} className="aspect-[3/2] w-full" />
            <Photo id={IMG.heli} w={600} h={400} className="aspect-[3/2] w-full" />
          </div>
        </div>
      </Section>

      <CtaBand title="The next chapter is 2028" text="Build on the success of 2026 and join DronTek Romania 2028 in Bucharest." primary={{ href: "/2028", label: "2028 overview" }} secondary={{ href: "/2028/exhibit", label: "Book a stand" }} />
    </>
  );
}
