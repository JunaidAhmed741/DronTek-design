import type { Metadata } from "next";
import { PartnerGrid } from "@/components/PartnerGrid";
import { CtaBand, PageHero, Section, SectionHead } from "@/components/ui";
import { IMG } from "@/data/media";
import { PARTNERS } from "@/data/site";

export const metadata: Metadata = { title: "Partners & Media Partners" };

export default function PartnersPage() {
  return (
    <>
      <PageHero eyebrow="Supporters" title="Partners" lead="DronTek is organised with the support of national institutions, industry associations and specialised media." image={IMG.convention} crumbs={[{ label: "Partners" }]} />
      <Section>
        <SectionHead eyebrow="Institutional" title="Institutional partners" />
        <PartnerGrid items={PARTNERS.institutional} />
        <div className="mt-16">
          <SectionHead eyebrow="Industry" title="Industry & association partners" />
          <PartnerGrid items={PARTNERS.industry} />
        </div>
        <div className="mt-16">
          <SectionHead eyebrow="Media" title="Media partners" />
          <PartnerGrid items={PARTNERS.media} />
        </div>
        <p className="mt-10 text-xs text-steel-400">Institutional and industry names are placeholders pending confirmed partner list and logos from BSDA.ro.</p>
      </Section>
      <CtaBand title="Become a partner" text="Sponsorship and partnership packages put your brand in front of delegations and decision-makers." primary={{ href: "/contact", label: "Discuss partnership" }} />
    </>
  );
}
