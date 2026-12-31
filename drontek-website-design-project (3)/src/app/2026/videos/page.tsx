import type { Metadata } from "next";
import { VideoEmbed } from "@/components/VideoEmbed";
import { PageHero, Section, SectionHead } from "@/components/ui";
import { IMG } from "@/data/media";
import { VIDEOS } from "@/data/site";

export const metadata: Metadata = { title: "2026 Aftermovies & Videos" };

export default function VideosPage() {
  const [main, ...rest] = VIDEOS;
  return (
    <>
      <PageHero eyebrow="2026 archive" title="Aftermovies" lead="Official films from the show – streamed from YouTube and Vimeo, loaded only when you press play." image={IMG.formation} crumbs={[{ label: "2026 Archive", href: "/2026" }, { label: "Videos" }]} />
      <Section className="!pt-10">
        <div className="mx-auto max-w-5xl">
          <VideoEmbed provider={main.provider} id={main.id} title={main.title} />
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="bg-tek-500 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">Featured · {main.year}</span>
            <h2 className="h-display text-3xl">{main.title}</h2>
          </div>
          <p className="mt-2 text-steel-500">{main.desc}</p>
        </div>

        <div className="mt-20">
          <SectionHead eyebrow="More films" title="Video library" />
          <div className="grid gap-8 md:grid-cols-2">
            {rest.map((v) => (
              <article key={v.id}>
                <VideoEmbed provider={v.provider} id={v.id} title={v.title} />
                <div className="mt-4 flex items-center gap-3">
                  <span className="bg-ink-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">{v.provider}</span>
                  <h3 className="h-display text-2xl">{v.title}</h3>
                </div>
                <p className="mt-1 text-sm text-steel-500">{v.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
