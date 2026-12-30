import type { Metadata } from "next";
import { NewsCard } from "@/components/NewsCard";
import { PageHero, Section } from "@/components/ui";
import { IMG } from "@/data/media";
import { NEWS } from "@/data/news";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  const sorted = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
  const [first, ...rest] = sorted;
  return (
    <>
      <PageHero eyebrow="Newsroom" title="Latest news" lead="Announcements, exhibitor updates, press releases and industry insight." image={IMG.techWeek} crumbs={[{ label: "News" }]} />
      <Section className="!pt-10">
        <NewsCard post={first} featured />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((n) => (
            <NewsCard key={n.slug} post={n} />
          ))}
        </div>
      </Section>
    </>
  );
}
