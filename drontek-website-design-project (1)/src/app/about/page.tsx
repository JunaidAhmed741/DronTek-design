import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Photo, PageHero, Section, SectionHead, Stat } from "@/components/ui";
import { IMG } from "@/data/media";

export const metadata: Metadata = { title: "About DronTek" };

const timeline = [
  ["2007", "The exhibition is created in its original form and begins to grow with every edition."],
  ["2016", "National pavilions and official delegations become a fixed part of the programme."],
  ["2024", "Counter-drone and autonomy rise to the top of exhibitor demand."],
  ["2026", "Tenth edition: 650+ exhibitors from 36 countries; 100+ companies present UAS and counter-UAS."],
  ["2028", "DronTek Romania launches at ROMEXPO with a dedicated live-demonstration zone."],
];

const domains = [
  "Unmanned aircraft systems (UAS)",
  "Counter-UAS & air defence",
  "Unmanned ground & maritime systems",
  "Sensors, radar & electro-optics",
  "Command, control & communications",
  "AI, autonomy & data fusion",
  "Propulsion, power & payloads",
  "Space-enabled & satellite services",
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="The DronTek concept" lead="An international, tri-service meeting place for unmanned systems, security and aerospace – created by the team behind a 20-year-old regional defence exhibition." image={IMG.droneSky} crumbs={[{ label: "About" }]} />

      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <div className="prose-dt text-lg">
            <SectionHead eyebrow="Who we are" title="Every two years, the whole offer meets the whole demand" />
            <p>
              DronTek is the international tri-service exhibition dedicated to unmanned systems, counter-UAS and aerospace technology. It is held every two years in order to gather the entire offer and demand of the domain in one place.
            </p>
            <p>
              The format was created in its original form in 2007 and has never stopped evolving. Attendee numbers have increased with every edition – visitors as well as exhibitors – making the show the region&apos;s main business platform for defence, aerospace and security.
            </p>
            <p>Past editions&apos; content – catalogue, exhibitor lists, galleries and reports – remains available in the <Link href="/2026" className="font-semibold text-tek-600 underline">2026 archive</Link>.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Photo id={IMG.droneWhite} w={600} h={800} alt="" className="row-span-2 h-full w-full" />
            <Photo id={IMG.akinci} w={600} h={400} alt="" className="aspect-[3/2] w-full" />
            <Photo id={IMG.auditorium} w={600} h={400} alt="" className="aspect-[3/2] w-full" />
          </div>
        </div>
      </Section>

      <Section dark>
        <SectionHead eyebrow="Domains" title="What you will see" light />
        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {domains.map((d, i) => (
            <div key={d} className="bg-ink-900 p-7 transition hover:bg-ink-700">
              <div className="h-display text-4xl text-tek-500">{String(i + 1).padStart(2, "0")}</div>
              <p className="mt-3 font-semibold">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Our story" title="Two decades of growth" />
        <ol className="relative space-y-8 border-l-2 border-steel-200 pl-8">
          {timeline.map(([y, t]) => (
            <li key={y} className="relative">
              <span className="absolute -left-[41px] top-1.5 h-4 w-4 border-2 border-tek-500 bg-white" />
              <div className="h-display text-4xl text-ink-900">{y}</div>
              <p className="mt-1 max-w-2xl text-steel-500">{t}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-10 sm:grid-cols-3">
          <Stat value="3" label="Days of business" />
          <Stat value="36+" label="Countries" />
          <Stat value="30+" label="Military delegations" />
        </div>
      </Section>

      <CtaBand title="Be part of the next chapter" text="Talk to the team about exhibiting, sponsoring, speaking or partnering." primary={{ href: "/contact", label: "Contact us" }} secondary={{ href: "/2028", label: "2028 edition" }} />
    </>
  );
}
