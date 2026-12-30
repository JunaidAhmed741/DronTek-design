import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { NewsCard } from "@/components/NewsCard";
import { PartnerGrid } from "@/components/PartnerGrid";
import { TeaserBook } from "@/components/TeaserBook";
import { VideoEmbed } from "@/components/VideoEmbed";
import { CtaBand, Photo, Section, SectionHead, Stat } from "@/components/ui";
import { IMG, px } from "@/data/media";
import { NEWS } from "@/data/news";
import { PARTNERS, SITE, STATS_2026, VIDEOS } from "@/data/site";

const pillars = [
  { t: "International", d: "DronTek brings together worldwide exhibitors, specialised visitors and official military delegations from around the world.", i: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" },
  { t: "Business", d: "Matchmaking, B2B meetings and national pavilions give exhibitors and visitors tools to develop commercial opportunities.", i: "M3 8h18v12H3zM8 8V5h8v3M3 13h18" },
  { t: "Showcase", d: "More than an exhibition: a live platform for life-size equipment, flight demonstrations, conferences and workshops.", i: "M3 17l6-6 4 4 8-9M15 6h6v6" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={px(IMG.heroDrone, 2000, 1200)} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />
        <div className="bg-grid absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]" />
        {/* radar */}
        <div className="pointer-events-none absolute -right-40 top-1/2 -z-10 hidden h-[640px] w-[640px] -translate-y-1/2 rounded-full border border-white/10 lg:block">
          <div className="absolute inset-[15%] rounded-full border border-white/10" />
          <div className="absolute inset-[30%] rounded-full border border-white/10" />
          <div className="absolute inset-[45%] rounded-full border border-tek-500/40" />
          <div className="radar-sweep absolute inset-0 rounded-full" />
        </div>

        <div className="wrap pb-20 pt-16 sm:pt-24 lg:pb-28">
          <p className="eyebrow rise">{SITE.dates} · {SITE.city}</p>
          <h1 className="h-display rise rise-2 mt-5 text-[clamp(3.5rem,11vw,9rem)]">
            Dron<span className="text-tek-500">Tek</span>
            <br />
            Romania <span className="text-transparent [-webkit-text-stroke:2px_#fff]">2028</span>
          </h1>
          <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-steel-200 sm:text-xl">{SITE.tagline}.</p>
          <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
            <Link href="/2028/visit" className="btn btn-primary">Register as visitor</Link>
            <Link href="/2028/exhibit" className="btn btn-ghost">Become an exhibitor</Link>
            <Link href="/2026/catalogue" className="btn btn-ghost">Browse 2026 catalogue</Link>
          </div>
          <div className="mt-14 max-w-xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-steel-300">Countdown to opening</p>
            <Countdown to={SITE.start} />
          </div>
        </div>

        {/* exhibitor / visitor tiles */}
        <div className="relative grid border-t border-white/10 md:grid-cols-2">
          {[
            { href: "/2028/exhibit", t: "Exhibitor", s: "Show us what you've got", img: IMG.droneOrange },
            { href: "/2028/visit", t: "Visitor", s: "We're waiting for your presence", img: IMG.hall },
          ].map((c) => (
            <Link key={c.t} href={c.href} className="group relative isolate flex items-end justify-between overflow-hidden p-8 sm:p-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={px(c.img, 1000, 400)} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30 transition duration-700 group-hover:scale-105 group-hover:opacity-50" />
              <div className="absolute inset-0 -z-10 bg-ink-900/70 transition group-hover:bg-tek-600/80" />
              <div>
                <div className="h-display text-5xl sm:text-6xl">{c.t}</div>
                <div className="mt-2 text-sm uppercase tracking-widest text-steel-200">{c.s}</div>
              </div>
              <span className="grid h-14 w-14 place-items-center border border-white/40 text-2xl transition group-hover:translate-x-2 group-hover:bg-white group-hover:text-tek-600">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden bg-tek-500 py-3 text-white" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.25em]">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-10">
              {["Unmanned aircraft", "Counter-UAS", "Robotics & autonomy", "Sensors & C4ISR", "Space-enabled services", "Live flight demonstrations", "Official delegations"].map((t) => (
                <span key={t + k} className="flex items-center gap-10">{t} <span className="text-ink-900">◆</span></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CONCEPT */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHead eyebrow="About us" title="The DronTek concept" />
            <div className="prose-dt -mt-4 text-lg">
              <p>
                DronTek, the international tri-service exhibition for unmanned systems, counter-UAS and aerospace technology, takes place every two years in Bucharest to bring the whole offer and demand of the domain together.
              </p>
              <p>Built on the proven formula and network of the 2026 archive edition, attendance of visitors as well as exhibitors keeps growing – and DronTek 2028 puts autonomy at the centre of it.</p>
            </div>
            <Link href="/about" className="btn btn-dark mt-2">Discover the concept</Link>
          </div>
          <div className="relative">
            <Photo id={IMG.droneOrange} w={1000} h={760} alt="Tactical drone in flight" className="aspect-[4/3] w-full" />
            <div className="absolute -bottom-6 -left-6 hidden bg-tek-500 p-6 text-white sm:block">
              <div className="h-display text-5xl">2007</div>
              <div className="text-xs font-semibold uppercase tracking-widest">Founding heritage</div>
            </div>
          </div>
        </div>
        <div className="mt-20 grid gap-px bg-steel-200 ring-1 ring-steel-200 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.t} className="bg-white p-8 transition hover:bg-ink-900 hover:text-white [&:hover_p]:text-steel-300">
              <svg className="mb-5 h-9 w-9 text-tek-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d={p.i} /></svg>
              <h3 className="h-display text-3xl">{p.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-500">{p.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ARCHIVE STATS */}
      <Section dark>
        <SectionHead eyebrow="Previous edition · 2026" title="Scale you can measure" lead="Archived figures from the 2026 edition set the benchmark for DronTek 2028." light />
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-3">
          {STATS_2026.map((s) => (
            <Stat key={s.label} value={s.value} label={s.label} light />
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/2026" className="btn btn-primary">Explore the 2026 archive</Link>
          <Link href="/2026/report" className="btn btn-ghost">Post-show report</Link>
        </div>
      </Section>

      {/* FLIP CATALOGUE */}
      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <TeaserBook />
          <div>
            <SectionHead eyebrow="Interactive publication" title="Flip through the 500+ page catalogue" lead="Read the official 2026 catalogue the way you would hold it: turn pages, zoom into exhibitor profiles, jump via thumbnails, go full screen or download the PDF." />
            <ul className="mb-8 grid grid-cols-2 gap-3 text-sm font-semibold text-ink-700">
              {["Realistic page-turn", "Thumbnail navigation", "Zoom & full screen", "Single / double page", "Share & download", "Mobile friendly"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-tek-500" />{t}</li>
              ))}
            </ul>
            <Link href="/2026/catalogue" className="btn btn-primary">Open the catalogue</Link>
          </div>
        </div>
      </Section>

      {/* NEWS */}
      <Section className="bg-white" >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead eyebrow="Newsroom" title="Latest news" />
          <Link href="/news" className="mb-10 text-xs font-semibold uppercase tracking-widest text-tek-600 hover:underline">All news →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {NEWS.slice(0, 3).map((n) => (
            <NewsCard key={n.slug} post={n} />
          ))}
        </div>
      </Section>

      {/* VIDEO + PHOTOS */}
      <Section>
        <SectionHead eyebrow="Presentation" title="Videos from the show" />
        <div className="grid gap-6 md:grid-cols-2">
          {VIDEOS.slice(0, 2).map((v) => (
            <div key={v.id}>
              <VideoEmbed provider={v.provider} id={v.id} title={v.title} />
              <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-ink-700">{v.title}</p>
            </div>
          ))}
        </div>
        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead eyebrow="Gallery" title="Photos from the show floor" />
            <Link href="/2026/gallery" className="mb-10 text-xs font-semibold uppercase tracking-widest text-tek-600 hover:underline">Full gallery →</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[IMG.akinci, IMG.formation, IMG.hall, IMG.droneWhite, IMG.heli, IMG.auditorium, IMG.typhoon, IMG.droneMountain].map((id, i) => (
              <Link href="/2026/gallery" key={id} className={`group relative overflow-hidden bg-ink-900 ${i === 0 || i === 5 ? "md:col-span-2" : ""}`}>
                <Photo id={id} w={800} h={520} alt="Show floor photo" className="aspect-[3/2] w-full transition duration-700 group-hover:scale-110" />
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* VENUE */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={px(IMG.convention, 1800, 800)} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/40" />
        <div className="wrap grid gap-10 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28">
          <div>
            <p className="eyebrow">Venue</p>
            <h2 className="h-display mt-3 text-4xl sm:text-6xl">{SITE.venue}</h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-steel-200">
              Located in the northern part of Bucharest, ROMEXPO is one of Romania&apos;s leading venues for international exhibitions and trade fairs. Spacious indoor and outdoor areas, modern facilities, and close proximity to Henri Coandă International Airport, major hotels and key transport links make it ideal for welcoming exhibitors, visitors and international delegations.
            </p>
            <Link href="/2028/venue" className="btn btn-primary mt-8">Venue & travel</Link>
          </div>
          <dl className="grid content-center gap-5 text-sm">
            {[["Dates", SITE.dates], ["Address", SITE.address], ["City", SITE.city], ["Airport", "Henri Coandă International (OTP) · ~15 km"]].map(([k, v]) => (
              <div key={k} className="border-l-2 border-tek-500 bg-white/5 px-5 py-3 backdrop-blur">
                <dt className="text-[11px] font-semibold uppercase tracking-widest text-tek-400">{k}</dt>
                <dd className="mt-0.5 text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* PARTNERS */}
      <Section>
        <SectionHead eyebrow="Supported by" title="Partners" />
        <PartnerGrid items={PARTNERS.institutional.slice(0, 4)} />
        <h3 className="h-display mb-5 mt-14 text-3xl">Media partners</h3>
        <PartnerGrid items={PARTNERS.media} />
        <div className="mt-10"><Link href="/partners" className="btn btn-outline">All partners</Link></div>
      </Section>

      <CtaBand title="Secure your place in 2028" text="Stand booking and visitor registration are open. Join exhibitors and delegations from more than 36 countries." primary={{ href: "/2028/exhibit", label: "Book a stand" }} secondary={{ href: "/2028/visit", label: "Register to visit" }} />
    </>
  );
}
