import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { Check, PageHero, Section, SectionHead } from "@/components/ui";
import { IMG } from "@/data/media";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Visit – Register for DronTek 2028" };

const days = [
  ["Day 1 · 10 May", "Official, military & business visitors", "09:00 – 18:00"],
  ["Day 2 · 11 May", "Official, military & business visitors", "09:00 – 18:00"],
  ["Day 3 · 12 May", "Outdoor area open to the general public", "09:00 – 16:00"],
];

export default function VisitPage() {
  return (
    <>
      <PageHero eyebrow="Visitor" title="We're waiting for your presence" lead="Meet exhibitors, watch live demonstrations and join the conference. Registration is free for professional visitors." image={IMG.hall} crumbs={[{ label: "2028 Edition", href: "/2028" }, { label: "Visit" }]} />

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHead eyebrow="Why visit" title="Who should attend" />
            <ul className="space-y-3 text-ink-700">
              <Check>Procurement officers, programme managers and operators from armed forces and security agencies</Check>
              <Check>Engineers, integrators and system architects looking for suppliers</Check>
              <Check>Policy makers, regulators and aviation authorities</Check>
              <Check>Investors, researchers and students in robotics, autonomy and aerospace</Check>
              <Check>Representatives of Romanian companies and local authorities (free registration)</Check>
            </ul>

            <h3 className="h-display mb-4 mt-12 text-3xl">Opening hours</h3>
            <div className="divide-y divide-steel-200 bg-white ring-1 ring-steel-200">
              {days.map(([d, who, t]) => (
                <div key={d} className="grid gap-1 p-4 sm:grid-cols-[150px_1fr_auto] sm:items-center">
                  <strong className="text-ink-900">{d}</strong>
                  <span className="text-sm text-steel-500">{who}</span>
                  <span className="font-mono text-xs font-semibold text-tek-600">{t}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-steel-500">Bring a photo ID. Official delegations are received at the dedicated VIP entrance; contact <a className="font-semibold text-tek-600" href={`mailto:${SITE.email}`}>{SITE.email}</a> for protocol arrangements.</p>
          </div>

          <div className="bg-white p-7 shadow-xl ring-1 ring-steel-200 sm:p-9" id="register">
            <h2 className="h-display text-4xl">Register now</h2>
            <p className="mb-6 mt-2 text-sm text-steel-500">Submit your details and we will email your visitor badge confirmation.</p>
            <InquiryForm kind="visitor" submitLabel="Register as visitor" />
          </div>
        </div>
      </Section>
    </>
  );
}
