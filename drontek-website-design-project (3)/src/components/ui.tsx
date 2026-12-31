import Link from "next/link";
import type { ReactNode } from "react";
import { px } from "@/data/media";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image: number;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={px(image, 1800, 700)} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/30" />
      <div className="bg-grid absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="wrap py-16 sm:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-steel-400">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span className="text-tek-500">/</span>
              {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-steel-200">{c.label}</span>}
            </span>
          ))}
        </nav>
        <p className="eyebrow rise">{eyebrow}</p>
        <h1 className="h-display rise rise-2 mt-4 max-w-4xl text-5xl sm:text-7xl">{title}</h1>
        {lead && <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-steel-200">{lead}</p>}
        {children && <div className="rise rise-3 mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      <div className="h-1.5 w-full bg-gradient-to-r from-tek-500 via-tek-500 to-transparent" />
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, center = false, light = false }: { eyebrow: string; title: string; lead?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className={`h-display mt-3 text-4xl sm:text-5xl ${light ? "text-white" : "text-ink-900"}`}>{title}</h2>
      {lead && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-steel-300" : "text-steel-500"}`}>{lead}</p>}
    </div>
  );
}

export function Section({ children, className = "", dark = false, id }: { children: ReactNode; className?: string; dark?: boolean; id?: string }) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${dark ? "relative overflow-hidden bg-ink-900 text-white" : ""} ${className}`}>
      {dark && <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />}
      <div className="wrap relative">{children}</div>
    </section>
  );
}

export function Stat({ value, label, light = false }: { value: string; label: string; light?: boolean }) {
  return (
    <div className={`border-l-2 border-tek-500 pl-5 ${light ? "text-white" : "text-ink-900"}`}>
      <div className="h-display text-5xl sm:text-6xl">{value}</div>
      <div className={`mt-1 text-xs font-semibold uppercase tracking-[0.18em] ${light ? "text-steel-300" : "text-steel-500"}`}>{label}</div>
    </div>
  );
}

export function CtaBand({ title, text, primary, secondary }: { title: string; text: string; primary: { href: string; label: string }; secondary?: { href: string; label: string } }) {
  return (
    <section className="relative overflow-hidden bg-tek-500 text-white">
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div className="wrap relative flex flex-col items-start justify-between gap-6 py-14 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="h-display text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-3 text-white/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={primary.href} className="btn btn-dark">{primary.label}</Link>
          {secondary && <Link href={secondary.href} className="btn bg-white text-tek-700 hover:bg-steel-100">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}

export function Check({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <svg className="mt-1 h-4 w-4 flex-none text-tek-500" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M2 8.5 6 12l8-8.5" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

export function Photo({ id, w = 1200, h = 800, alt = "", className = "" }: { id: number; w?: number; h?: number; alt?: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={px(id, w, h)} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
}
