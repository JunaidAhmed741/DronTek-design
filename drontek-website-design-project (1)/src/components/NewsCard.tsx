import Link from "next/link";
import type { NewsPost } from "@/data/news";
import { Photo } from "./ui";

export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export function NewsCard({ post, featured = false }: { post: NewsPost; featured?: boolean }) {
  return (
    <Link href={`/news/${post.slug}`} className={`card group flex overflow-hidden transition hover:-translate-y-1 hover:shadow-xl ${featured ? "flex-col lg:flex-row" : "flex-col"}`}>
      <div className={`overflow-hidden bg-ink-900 ${featured ? "lg:w-1/2" : ""}`}>
        <Photo id={post.image} w={900} h={560} alt="" className={`w-full transition duration-700 group-hover:scale-105 ${featured ? "h-64 lg:h-full" : "h-52"}`} />
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:w-1/2 lg:p-10" : ""}`}>
        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-widest">
          <span className="bg-tek-500 px-2 py-1 text-white">{post.category}</span>
          <time className="text-steel-500" dateTime={post.date}>{fmtDate(post.date)}</time>
        </div>
        <h3 className={`h-display mt-4 text-ink-900 transition group-hover:text-tek-600 ${featured ? "text-4xl" : "text-2xl"}`}>{post.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-steel-500">{post.excerpt}</p>
        <span className="mt-5 text-xs font-semibold uppercase tracking-widest text-tek-600">Read more →</span>
      </div>
    </Link>
  );
}
