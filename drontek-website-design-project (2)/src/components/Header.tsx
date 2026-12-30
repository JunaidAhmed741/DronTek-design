"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/data/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 transition-all ${scrolled ? "bg-ink-950/95 shadow-lg shadow-black/20 backdrop-blur" : "bg-ink-950"}`}>
      {/* top utility strip */}
      <div className="hidden border-b border-white/10 bg-ink-900 text-[11px] uppercase tracking-[0.16em] text-steel-300 lg:block">
        <div className="wrap flex h-8 items-center justify-between">
          <span>
            <span className="text-tek-400">●</span> {SITE.dates} · {SITE.venue}, {SITE.city}
          </span>
          <span className="flex items-center gap-5">
            <Link href="/2026/catalogue" className="hover:text-white">2026 Catalogue</Link>
            <Link href="/2028/floor-plan" className="hover:text-white">Floor plan</Link>
            <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
          </span>
        </div>
      </div>

      <div className="wrap flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="DronTek Romania – home">
          <Logo light />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className={`flex items-center gap-1.5 px-4 py-6 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive(item.href) ? "text-tek-400" : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
                {item.children && (
                  <svg width="9" height="9" viewBox="0 0 10 10" className="opacity-60 transition group-hover:rotate-180">
                    <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                )}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full w-80 translate-y-2 border-t-2 border-tek-500 bg-ink-900 opacity-0 shadow-2xl shadow-black/40 transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} className="block border-b border-white/5 px-5 py-3.5 transition hover:bg-ink-700">
                      <span className={`block text-sm font-semibold ${pathname === c.href ? "text-tek-400" : "text-white"}`}>{c.label}</span>
                      {c.desc && <span className="mt-0.5 block text-xs text-steel-400">{c.desc}</span>}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/2028/exhibit" className="btn btn-primary ml-4 !py-2.5">
            Book a stand
          </Link>
        </nav>

        <button
          className="grid h-11 w-11 place-items-center text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-white/10 bg-ink-900 lg:hidden">
          <div className="wrap py-3">
            {NAV.map((item) => (
              <div key={item.label} className="border-b border-white/10">
                <div className="flex items-center justify-between">
                  <Link href={item.href} className="flex-1 py-4 text-sm font-semibold uppercase tracking-widest text-white">
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      className="grid h-10 w-10 place-items-center text-steel-300"
                      aria-label={`Expand ${item.label}`}
                      onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    >
                      <svg width="14" height="14" viewBox="0 0 10 10" className={expanded === item.label ? "rotate-180" : ""}>
                        <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    </button>
                  )}
                </div>
                {item.children && expanded === item.label && (
                  <div className="pb-3 pl-3">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block py-2.5 text-sm text-steel-300 hover:text-tek-400">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="grid grid-cols-2 gap-3 py-5">
              <Link href="/2028/visit" className="btn btn-ghost">Register</Link>
              <Link href="/2028/exhibit" className="btn btn-primary">Book stand</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
