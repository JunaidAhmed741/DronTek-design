import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { Check, PageHero, Section, SectionHead } from "@/components/ui";
import { IMG } from "@/data/media";

export const metadata: Metadata = { title: "Exhibit – Book a Stand at DronTek 2028" };

const packages = [
  { n: "Indoor space only", p: "from €280 / m²", d: "Bare floor space in the air-conditioned halls. Build your own stand.", f: ["Min. 18 m²", "Electrical connection available", "Listing in catalogue & app"], hl: false },
  { n: "Indoor shell scheme", p: "from €340 / m²", d: "Fully equipped turnkey stand – walls, fascia, lighting, carpet, furniture.", f: ["Min. 9 m²", "Fascia with company name", "Power socket & spotlights", "Listing in catalogue & app"], hl: true },
  { n: "Outdoor demo area", p: "from €95 / m²", d: "Static display and vehicle space on the apron with access to the demo zone.", f: ["Min. 100 m²", "Flight demo slot request", "Hard standing & fencing", "Listing in catalogue & app"], hl: false },
  { n: "National pavilion", p: "On request", d: "Organise a collective stand for your national industry or trade body.", f: ["Dedicated pavilion area", "Co-ordinated build", "Official opening visit", "Cost-sharing for members"], hl: false },
];

export default function ExhibitPage() {
  return (
    <>
      <PageHero eyebrow="Exhibitor" title="Show us what you've got" lead="Present life-size systems and live demos to delegations, buyers and integrators from across Europe and beyond." image={IMG.droneOrange} crumbs={[{ label: "2028 Edition", href: "/2028" }, { label: "Exhibit" }]}>
        <a href="#book" className="btn btn-primary">Request a stand</a>
        <Link href="/2026/catalogue?pub=brochure" className="btn btn-ghost">Read the brochure</Link>
      </PageHero>

      <Section>
        <SectionHead eyebrow="Stand options" title="Choose your format" lead="Indicative placeholder rates – final prices are confirmed in the exhibitor contract." />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((p) => (
            <div key={p.n} className={`flex flex-col p-7 ${p.hl ? "bg-ink-900 text-white shadow-2xl ring-2 ring-tek-500" : "card"}`}>
              {p.hl && <span className="mb-3 w-fit bg-tek-500 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest">Most popular</span>}
              <h3 className="h-display text-3xl">{p.n}</h3>
              <div className={`mt-2 text-lg font-bold ${p.hl ? "text-tek-400" : "text-tek-600"}`}>{p.p}</div>
              <p className={`mt-3 text-sm ${p.hl ? "text-steel-300" : "text-steel-500"}`}>{p.d}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm">
                {p.f.map((f) => (
                  <Check key={f}>{f}</Check>
                ))}
              </ul>
              <a href="#book" className={`btn mt-7 ${p.hl ? "btn-primary" : "btn-dark"}`}>Enquire</a>
            </div>
          ))}
        </div>
      </Section>

      <Section dark>
        <SectionHead eyebrow="Why exhibit" title="Benefits of showing at DronTek" light />
        <div className="grid gap-px bg-white/10 md:grid-cols-3">
          {[
            ["Qualified delegations", "Official military and civil delegations from 30+ countries are invited to tour the exhibition."],
            ["Live demonstrations", "Fly or drive your systems in the dedicated, safety-managed demonstration zone."],
            ["Matchmaking", "Pre-scheduled B2B meetings, a visitor app and the ExpoFP floor plan keep your stand busy."],
            ["Conference stage", "Present your technology in the conference and workshop programme."],
            ["Media reach", "Coverage through media partners and the post-show report."],
            ["Archive visibility", "Your profile lives on in the online catalogue and exhibitor directory."],
          ].map(([t, d]) => (
            <div key={t} className="bg-ink-900 p-7">
              <h3 className="h-display text-2xl text-tek-400">{t}</h3>
              <p className="mt-2 text-sm text-steel-300">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/2028/floor-plan" className="btn btn-primary">View floor plan</Link>
          <Link href="/2028/logistics" className="btn btn-ghost">Exhibitor logistics</Link>
        </div>
      </Section>

      <Section id="book">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHead eyebrow="Book" title="Request a stand" />
            <p className="text-steel-500">Tell us what you plan to show and how much space you need. The sales team replies with availability, a location proposal and the exhibitor contract.</p>
            <ol className="mt-8 space-y-5">
              {["Submit your request", "Receive a proposal & floor plan location", "Sign the contract & pay the deposit", "Access the exhibitor portal & logistics guide"].map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="h-display grid h-11 w-11 flex-none place-items-center bg-tek-500 text-2xl text-white">{i + 1}</span>
                  <span className="font-semibold text-ink-800">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-white p-7 shadow-xl ring-1 ring-steel-200 sm:p-9">
            <InquiryForm kind="exhibitor" submitLabel="Send stand request" />
          </div>
        </div>
      </Section>
    </>
  );
}
