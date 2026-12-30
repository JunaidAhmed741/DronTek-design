import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fmtDate, NewsCard } from "@/components/NewsCard";
import { CtaBand, PageHero, Photo, Section } from "@/components/ui";
import { NEWS, getPost } from "@/data/news";

export function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "News" };
}

export default async function NewsArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = NEWS.filter((n) => n.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={`${post.category} · ${fmtDate(post.date)}`} title={post.title} image={post.image} crumbs={[{ label: "News", href: "/news" }, { label: "Article" }]} />
      <Section className="!pb-10">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_260px]">
          <article>
            <Photo id={post.image} w={1200} h={640} alt="" className="mb-8 aspect-[16/8] w-full" />
            <p className="mb-6 text-xl font-medium leading-relaxed text-ink-800">{post.excerpt}</p>
            <div className="prose-dt text-lg">
              {post.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <Link href="/news" className="mt-6 inline-block text-xs font-semibold uppercase tracking-widest text-tek-600 hover:underline">← Back to all news</Link>
          </article>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="bg-ink-900 p-6 text-white">
              <h3 className="h-display text-2xl text-tek-400">Press contact</h3>
              <p className="mt-2 text-sm text-steel-300">Media accreditation and press kits:</p>
              <a href="mailto:press@drontek.ro" className="mt-2 block text-sm font-semibold underline">press@drontek.ro</a>
            </div>
            <Link href="/2028/exhibit" className="btn btn-primary w-full">Book a stand</Link>
          </aside>
        </div>
      </Section>
      <Section className="!pt-6">
        <h2 className="h-display mb-6 text-3xl">More news</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {more.map((n) => (
            <NewsCard key={n.slug} post={n} />
          ))}
        </div>
      </Section>
      <CtaBand title="Stay in the loop" text="Subscribe to event updates using the form in the footer, or get in touch with our team." primary={{ href: "/contact", label: "Contact us" }} />
    </>
  );
}
