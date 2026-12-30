import type { Metadata } from "next";
import { PhotoGallery } from "@/components/PhotoGallery";
import { PageHero, Section } from "@/components/ui";
import { IMG } from "@/data/media";

export const metadata: Metadata = { title: "2026 Photo Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="2026 archive" title="Photo gallery" lead="Exhibition floor, live demonstrations, conference sessions and official delegations – in photos." image={IMG.smoke} crumbs={[{ label: "2026 Archive", href: "/2026" }, { label: "Gallery" }]} />
      <Section className="!pt-10">
        <PhotoGallery />
        <p className="mt-10 text-xs text-steel-400">Placeholder stock photography (Pexels). Replace with the BSDA 2026 archive images in <code className="font-mono">src/data/media.ts</code>.</p>
      </Section>
    </>
  );
}
