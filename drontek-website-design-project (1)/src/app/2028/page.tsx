import type { Metadata } from "next";
import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { CtaBand, PageHero, Photo, Section, SectionHead } from "@/components/ui";
import { IMG } from "@/data/media";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "2028 Edition – Overview & Programme" };

const themes = [
  { t: "Unmanned Aircraft", d: "From micro-UAS to MALE/HALE platforms, payloads and ground control.", img: IMG.droneOrange },
  { t: "Counter-UAS", d: "Detection, tracking, identification and defeat across layered defence.", img: IMG.droneSky },
  { t: "Autonomy & AI", d: "Swarming, onboard processing, decision support and human-machine teaming.", img: IMG.droneTop },
  { t: "Aerospace & Space", d: "Airframes, avionics, propulsion and space-enabled services.", img: IMG.formation },
];

const programme = [
  { day: "Day 1", date: "10 May", items: [["09:00", "Opening ceremony & official tour"], ["11:00", "Plenary: Autonomy and resilience in the Black Sea region"], ["14:00", "Live demo block A – UAS"], ["16:30", "National pavilions reception"]] },
  { day: "Day 2", date: "11 May", items: [["09:30", "Conference: Counter-UAS integration"], ["12:00", "Delegations & B2B matchmaking"], ["14:00", "Live demo block B – Counter-UAS"], ["17:00", "Industry networking evening"]] },
  { day: "Day 3", date: "12 May", items: [["09:30", "Workshops: Regulation & airspace integration"], ["11:30", "Live demo block C – Unmanned ground & maritime"], ["13:00", "Outdoor area open to public"], ["16:00", "Closing & awards"]] },
];

export default function Edition2028() {
  return (
    <>
      <PageHero eyebrow="Upcoming edition" title="DronTek Romania 2028" lead={`${SITE.dates} · ${SITE.venue}, ${SITE.city}. Three days of exhibition, conference and live demonstrations.`} image={IMG.droneDesert} crumbs={[{ label: "2028 Edition" }]}>
        <Link href="/2028/visit" className="btn btn-primary">Register to visit</Link>
        <Link href="/2028/exhibit" className="btn btn-ghost">Book a stand</Link>
      </PageHero>

      <section className="bg-ink-900 py-10 text-white">
        <div className="wrap flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow">Save the date</p>
            <p className="h-display mt-2 text-4xl">{SITE.dates}</p>
          </div>
          <div className="w-full max-w-lg"><Countdown to={SITE.start} /></div>
        </div>
      </section>

      <Section>
        <SectionHead eyebrow="Themes" title="Four pillars of the 2028 edition" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {themes.map((t) => (
            <article key={t.t} className="group relative isolate flex min-h-[360px] flex-col justify-end overflow-hidden p-6 text-white">
              <Photo id={t.img} w={700} h={900} className="absolute inset-0 -z-20 h-full w-full transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/50 to-ink-950/10" />
              <h3 className="h-display text-3xl">{t.t}</h3>
              <p className="mt-2 text-sm text-steel-200">{t.d}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section dark id="programme">
        <SectionHead eyebrow="Programme" title="Draft schedule" lead="Provisional – the final programme is published in the 2028 brochure and on this page." light />
        <div className="grid gap-6 lg:grid-cols-3">
          {programme.map((d) => (
            <div key={d.day} className="bg-white/5 p-7 ring-1 ring-white/10">
              <div className="flex items-baseline justify-between border-b border-white/15 pb-3">
                <span className="h-display text-4xl text-tek-500">{d.day}</span>
                <span className="text-xs font-semibold uppercase tracking-widest text-steel-300">{d.date} 2028</span>
              </div>
              <ul className="mt-4 space-y-4">
                {d.items.map(([time, what]) => (
                  <li key={time} className="grid grid-cols-[56px_1fr] gap-3 text-sm">
                    <span className="font-mono text-tek-400">{time}</span>
                    <span className="text-steel-100">{what}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Plan your visit" title="Everything for 2028" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["/2028/visit", "Visit", "Registration, opening hours and delegations"],
            ["/2028/exhibit", "Exhibit", "Stand packages and booking"],
            ["/2028/floor-plan", "Floor plan", "Interactive ExpoFP stand map"],
            ["/2028/logistics", "Logistics", "Freight, customs and build-up"],
          ].map(([h, t, d]) => (
            <Link key={h} href={h} className="card group p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="h-display text-3xl group-hover:text-tek-600">{t}</h3>
              <p className="mt-2 text-sm text-steel-500">{d}</p>
              <span className="mt-6 inline-block text-xl text-tek-500 transition group-hover:translate-x-2">→</span>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand title="Download the 2028 brochure" text="The exhibitor brochure covers packages, rates, sponsorship and the draft programme." primary={{ href: "/2026/catalogue?pub=brochure", label: "Read brochure" }} secondary={{ href: "/contact", label: "Talk to sales" }} />
    </>
  );
}
