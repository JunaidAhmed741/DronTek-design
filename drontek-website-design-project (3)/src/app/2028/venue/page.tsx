import type { Metadata } from "next";
import { PageHero, Photo, Section, SectionHead } from "@/components/ui";
import { IMG } from "@/data/media";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Venue & Travel – ROMEXPO Bucharest" };

const travel = [
  ["By air", "Henri Coandă International Airport (OTP) – about 15 km north of the venue. Taxi or ride-hailing ~25 min; express shuttle from the airport to the centre."],
  ["By metro & bus", "Metro line M4 / M1 interchange and several bus and tram lines serve the northern district. Official event shuttles run during the show."],
  ["By train", "Gara de Nord is ~20 min away by taxi; high-speed links connect Bucharest to major Romanian cities."],
  ["By car", "Dedicated parking for visitors; exhibitor vehicle passes are issued with your badge. Use the Mărăști / Expoziției approach."],
];

export default function VenuePage() {
  const q = encodeURIComponent("ROMEXPO Bucharest");
  return (
    <>
      <PageHero eyebrow="Venue" title={SITE.venue} lead="One of Romania's leading venues for international exhibitions – spacious indoor halls, a large outdoor area and fast access to the airport." image={IMG.convention} crumbs={[{ label: "2028 Edition", href: "/2028" }, { label: "Venue & travel" }]} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="The venue" title="Exhibition centre in the northern capital" />
            <div className="prose-dt text-lg">
              <p><strong>ROMEXPO Exhibition Centre</strong>, located in Bucharest, Romania, is one of the country&apos;s leading venues for international exhibitions, trade fairs and business events.</p>
              <p>Situated in the northern part of the capital, it offers excellent accessibility, spacious indoor and outdoor exhibition areas and modern facilities suitable for events of all sizes. Its strategic location, close to Henri Coandă International Airport, major hotels and key transport links, makes it an ideal venue for welcoming exhibitors, visitors and international delegations.</p>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4">
              {[["Address", SITE.address], ["Dates", SITE.dates], ["Indoor halls", "Multiple air-conditioned pavilions"], ["Outdoor area", "Static park & demo zone"]].map(([k, v]) => (
                <div key={k} className="border-l-2 border-tek-500 bg-white p-4 ring-1 ring-steel-200">
                  <dt className="text-[11px] font-semibold uppercase tracking-widest text-tek-600">{k}</dt>
                  <dd className="mt-1 text-sm text-ink-800">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-4">
            <Photo id={IMG.hall} w={1000} h={620} alt="Exhibition hall" className="aspect-[16/10] w-full" />
            <div className="aspect-[16/10] overflow-hidden bg-ink-900 ring-1 ring-steel-200">
              <iframe title="Venue map" className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${q}&output=embed`} />
            </div>
          </div>
        </div>
      </Section>

      <Section dark>
        <SectionHead eyebrow="Getting here" title="Travel information" light />
        <div className="grid gap-px bg-white/10 md:grid-cols-2">
          {travel.map(([t, d]) => (
            <div key={t} className="bg-ink-900 p-7">
              <h3 className="h-display text-3xl text-tek-500">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-200">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            ["Hotels", "Partner hotels in the 3–5★ range, with event rates and shuttle service. Booking links are published with the exhibitor and visitor confirmation emails."],
            ["Visas & entry", "Romania is an EU and Schengen member. Citizens of many countries need a Schengen visa – we issue invitation letters on request."],
            ["Local tips", "Bucharest is safe and walkable; ride-hailing is inexpensive. May weather is mild (15–24°C), with occasional showers – plan for outdoor demos."],
          ].map(([t, d]) => (
            <div key={t} className="card p-7">
              <h3 className="h-display text-3xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-500">{d}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
