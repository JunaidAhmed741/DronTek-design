import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero, Section } from "@/components/ui";
import { IMG } from "@/data/media";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us" };

const teams = [
  ["General enquiries", SITE.email],
  ["Exhibitors & sales", SITE.exhibitorsEmail],
  ["Press & media", SITE.pressEmail],
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Get in touch" title="Contact us" lead="Questions about exhibiting, visiting, sponsorship or the 2026 archive? Our team replies within two working days." image={IMG.registration} crumbs={[{ label: "Contact" }]} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-6">
            <div className="bg-ink-900 p-8 text-white">
              <h2 className="h-display text-3xl text-tek-400">{SITE.name}</h2>
              <p className="mt-1 text-sm text-steel-300">{SITE.organiser}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div><dt className="text-[11px] font-semibold uppercase tracking-widest text-steel-400">Phone</dt><dd><a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-tek-400">{SITE.phone}</a></dd></div>
                <div><dt className="text-[11px] font-semibold uppercase tracking-widest text-steel-400">Venue</dt><dd>{SITE.venue}<br />{SITE.address}<br />{SITE.city}</dd></div>
                <div><dt className="text-[11px] font-semibold uppercase tracking-widest text-steel-400">Event dates</dt><dd>{SITE.dates}</dd></div>
              </dl>
            </div>
            <div className="card divide-y divide-steel-200">
              {teams.map(([t, m]) => (
                <div key={t} className="flex items-center justify-between gap-3 p-4 text-sm">
                  <span className="font-semibold text-ink-800">{t}</span>
                  <a href={`mailto:${m}`} className="text-tek-600 hover:underline">{m}</a>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white p-7 shadow-xl ring-1 ring-steel-200 sm:p-9">
            <h2 className="h-display text-4xl">Send us a message</h2>
            <p className="mb-6 mt-2 text-sm text-steel-500">Fields marked * are required.</p>
            <InquiryForm kind="contact" />
          </div>
        </div>
      </Section>
    </>
  );
}
