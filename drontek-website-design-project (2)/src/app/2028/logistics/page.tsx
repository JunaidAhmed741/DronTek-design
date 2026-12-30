import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Check, PageHero, Section, SectionHead } from "@/components/ui";
import { IMG } from "@/data/media";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Exhibitor Logistics & Services" };

const timeline = [
  ["T–6 months", "Stand contract signed; deposit paid; exhibitor portal access"],
  ["T–3 months", "Submit stand design, demo-slot request and shipping declarations"],
  ["T–6 weeks", "Customs documents, ATA carnets and end-user certificates submitted"],
  ["T–1 week", "Build-up starts for shell and custom stands"],
  ["T–2 days", "Outdoor equipment positioning and safety inspection"],
  ["Show days", "Open 09:00 – 18:00; exhibitor entry from 07:30"],
  ["T+1 day", "Dismantling and equipment removal"],
];

const services = [
  { t: "Freight & customs", d: "Official forwarders handle door-to-stand delivery, temporary import (ATA carnet / TIR) and return shipping.", i: "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z" },
  { t: "Stand construction", d: "Shell scheme and custom-build contractors; rigging, flooring and furniture hire.", i: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" },
  { t: "Power, water & data", d: "Electrical, compressed-air, water and high-speed internet orders through the portal.", i: "M13 2 4 14h7l-1 8 9-12h-7z" },
  { t: "Security & airspace", d: "Perimeter security, equipment guarding and drone-flight authorisations coordinated with the authorities.", i: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" },
  { t: "Visas & invitations", d: "Official invitation letters for exhibitors and delegates who need a visa for Romania.", i: "M4 5h16v14H4zM8 10h8M8 14h5" },
  { t: "Hotels & transfers", d: "Negotiated hotel rates and airport / venue shuttles in central and northern Bucharest.", i: "M3 20V8l9-5 9 5v12M9 20v-6h6v6" },
  { t: "Hospitality & catering", d: "Stand catering, VIP lounges and meeting rooms available to book.", i: "M6 3v8a3 3 0 006 0V3M9 3v18M17 3c-2 2-2 6 0 8v10" },
  { t: "Passes & badges", d: "Exhibitor badges, vehicle passes and guest invitations managed online.", i: "M5 3h14v18H5zM9 7h6M9 11h6M9 15h3" },
];

const downloads = ["Exhibitor manual (PDF)", "Technical regulations (PDF)", "Customs & dual-use guidance (PDF)", "Demo-zone safety rules (PDF)", "Stand design guidelines (PDF)", "Order forms (ZIP)"];

export default function LogisticsPage() {
  return (
    <>
      <PageHero eyebrow="Exhibitors" title="Logistics & services" lead="Everything you need to move equipment, build your stand and run your show – in one place." image={IMG.machinery} crumbs={[{ label: "2028 Edition", href: "/2028" }, { label: "Exhibitor logistics" }]} />

      <Section>
        <SectionHead eyebrow="Services" title="We take care of the details" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.t} className="card p-6 transition hover:-translate-y-1 hover:shadow-xl">
              <svg className="mb-4 h-9 w-9 text-tek-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={s.i} /></svg>
              <h3 className="h-display text-2xl">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-500">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHead eyebrow="Schedule" title="Exhibitor timeline" light />
            <p className="text-steel-300">Indicative milestones. Final build-up and dismantling windows are issued in the exhibitor manual.</p>
          </div>
          <ol className="space-y-px bg-white/10">
            {timeline.map(([t, d]) => (
              <li key={t} className="grid gap-1 bg-ink-900 p-5 sm:grid-cols-[130px_1fr] sm:items-center">
                <span className="h-display text-2xl text-tek-500">{t}</span>
                <span className="text-sm text-steel-200">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Shipping to Romania" title="Customs checklist" />
            <ul className="space-y-3 text-ink-700">
              <Check>EU exhibitors: standard intra-EU movement; invoice & packing list</Check>
              <Check>Non-EU exhibitors: temporary admission with ATA carnet or customs bond</Check>
              <Check>Dual-use & military goods: export licences and end-user statements</Check>
              <Check>UAS batteries (lithium): UN38.3 documentation and DG-compliant packaging</Check>
              <Check>Flight demonstrations: airworthiness, insurance and pilot qualification evidence</Check>
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Documents" title="Downloads" />
            <div className="divide-y divide-steel-200 bg-white ring-1 ring-steel-200">
              {downloads.map((d) => (
                <div key={d} className="flex items-center justify-between gap-4 p-4">
                  <span className="flex items-center gap-3 text-sm font-semibold text-ink-800">
                    <svg className="h-5 w-5 text-tek-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2h9l5 5v15H6zM14 2v6h6" /></svg>
                    {d}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-steel-400">Available to exhibitors</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 bg-ink-900 p-8 text-white sm:flex-row sm:items-center">
          <div>
            <h3 className="h-display text-3xl">Exhibitor services desk</h3>
            <p className="mt-1 text-sm text-steel-300">{SITE.exhibitorsEmail} · {SITE.phone}</p>
          </div>
          <Link href="/contact" className="btn btn-primary">Contact the desk</Link>
        </div>
      </Section>

      <CtaBand title="Not an exhibitor yet?" text="Request a stand proposal and get access to the exhibitor portal." primary={{ href: "/2028/exhibit#book", label: "Request a stand" }} />
    </>
  );
}
