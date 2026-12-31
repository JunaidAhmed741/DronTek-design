import type { Metadata } from "next";
import { ExhibitorDirectory } from "@/components/ExhibitorDirectory";
import { PageHero, Section } from "@/components/ui";
import { IMG } from "@/data/media";

export const metadata: Metadata = { title: "2026 Exhibitor Directory" };

export default function ExhibitorsPage() {
  return (
    <>
      <PageHero eyebrow="2026 archive" title="List of exhibitors" lead="Browse exhibitors grouped by country or alphabetically, filter by sector and find stand locations." image={IMG.machinery} crumbs={[{ label: "2026 Archive", href: "/2026" }, { label: "Exhibitors" }]} />
      <Section className="!pt-10">
        <ExhibitorDirectory />
      </Section>
    </>
  );
}
