"use client";

/**
 * Flipbook – a DearPDF/DearFlip-style 3D page-turn PDF viewer.
 *  - Renders any PDF with pdf.js, lazily (works for 500+ page catalogues)
 *  - Page-turn animation by StPageFlip
 *  - Toolbar: thumbnails, first/prev/next/last, page jump, zoom, single-page
 *    mode, sound, share, download, fullscreen – the same set BSDA.ro offers.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { getSamplePdfUrl } from "@/lib/samplePdfs";

type PDFDocumentProxy = import("pdfjs-dist").PDFDocumentProxy;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PF = any;

const ZOOMS = [1, 1.5, 2, 3];
const PAGE_PX = 1100; // rendered width of one page in px
const KEEP = 36; // max cached page images

const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICONS = {
  thumbs: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  first: "M6 5v14M19 5l-9 7 9 7z",
  prev: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  last: "M18 5v14M5 5l9 7-9 7z",
  zoomIn: "M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-4.5-4.5M11 8v6M8 11h6",
  zoomOut: "M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-4.5-4.5M8 11h6",
  single: "M7 3h10a1 1 0 011 1v16a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z",
  double: "M3 5h8v14H3zM13 5h8v14h-8z",
  sound: "M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13",
  mute: "M11 5 6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6",
  share: "M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v13",
  download: "M12 3v12M7 10l5 5 5-5M4 20h16",
  full: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  exit: "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5",
};

function Thumb({ i, ratio, active, request, onGo }: { i: number; ratio: number; active: boolean; request: (i: number) => Promise<string>; onGo: (i: number) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [url, setUrl] = useState<string>("");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          request(i).then((u) => alive && setUrl(u)).catch(() => {});
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
    };
  }, [i, request]);
  return (
    <button ref={ref} className="fb-thumb" data-active={active} onClick={() => onGo(i)} aria-label={`Go to page ${i + 1}`}>
      <span style={{ ["--pr" as string]: String(ratio) }}>{url && <img src={url} alt="" />}</span>
      {i + 1}
    </button>
  );
}

export function Flipbook({ src, title, downloadName }: { src: string; title: string; downloadName?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const pfRef = useRef<PF>(null);
  const docRef = useRef<PDFDocumentProxy | null>(null);
  const urlsRef = useRef<Map<number, string>>(new Map());
  const thumbsRef = useRef<Map<number, string>>(new Map());
  const inflight = useRef<Set<number>>(new Set());
  const pagesEls = useRef<HTMLDivElement[]>([]);
  const mainQ = useRef<Promise<unknown>>(Promise.resolve());
  const thumbQ = useRef<Promise<unknown>>(Promise.resolve());
  const currentRef = useRef(0);
  const soundRef = useRef(true);
  const audioRef = useRef<AudioContext | null>(null);
  const deadRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [fileHref, setFileHref] = useState(src);
  const [meta, setMeta] = useState<{ pages: number; ratio: number } | null>(null);
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState(0);
  const [portrait, setPortrait] = useState(false);
  const [thumbsOpen, setThumbsOpen] = useState(false);
  const [single, setSingle] = useState(false);
  const [zoomIdx, setZoomIdx] = useState(0);
  const [sound, setSound] = useState(true);
  const [fs, setFs] = useState(false);
  const [toast, setToast] = useState("");
  const [jump, setJump] = useState("");

  const zoom = ZOOMS[zoomIdx];

  /* ───────── PDF → image helpers ───────── */
  const renderToUrl = useCallback(async (index: number, width: number, quality: number) => {
    const doc = docRef.current;
    if (!doc) throw new Error("no doc");
    const page = await doc.getPage(index + 1);
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: width / base.width });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no ctx");
    await page.render({ canvas, canvasContext: ctx, viewport }).promise;
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/jpeg", quality));
    page.cleanup();
    canvas.width = canvas.height = 0;
    if (!blob) throw new Error("blob failed");
    return URL.createObjectURL(blob);
  }, []);

  const evict = useCallback(() => {
    const urls = urlsRef.current;
    if (urls.size <= KEEP) return;
    const cur = currentRef.current;
    const keys = [...urls.keys()].sort((a, b) => Math.abs(b - cur) - Math.abs(a - cur));
    while (urls.size > KEEP && keys.length) {
      const k = keys.shift()!;
      if (Math.abs(k - cur) <= 8) break;
      const u = urls.get(k);
      urls.delete(k);
      if (u) URL.revokeObjectURL(u);
      const img = pagesEls.current[k]?.querySelector("img");
      if (img) img.removeAttribute("src");
    }
  }, []);

  const renderPage = useCallback(
    (i: number) => {
      const urls = urlsRef.current;
      const total = docRef.current?.numPages ?? 0;
      if (i < 0 || i >= total) return Promise.resolve();
      if (urls.has(i)) {
        const img = pagesEls.current[i]?.querySelector("img");
        if (img && !img.getAttribute("src")) img.src = urls.get(i)!;
        return Promise.resolve();
      }
      if (inflight.current.has(i)) return Promise.resolve();
      inflight.current.add(i);
      const job = mainQ.current.then(async () => {
        if (deadRef.current) return;
        try {
          const u = await renderToUrl(i, PAGE_PX, 0.86);
          if (deadRef.current) {
            URL.revokeObjectURL(u);
            return;
          }
          urls.set(i, u);
          const img = pagesEls.current[i]?.querySelector("img");
          if (img) img.src = u;
          evict();
        } catch {
          /* ignore single page failures */
        } finally {
          inflight.current.delete(i);
        }
      });
      mainQ.current = job;
      return job;
    },
    [renderToUrl, evict],
  );

  const ensureAround = useCallback(
    (center: number) => {
      const order = [0, 1, -1, 2, 3, -2, 4, 5];
      order.forEach((d) => renderPage(center + d));
    },
    [renderPage],
  );

  const requestThumb = useCallback(
    (i: number) => {
      const cached = thumbsRef.current.get(i);
      if (cached) return Promise.resolve(cached);
      return new Promise<string>((resolve, reject) => {
        thumbQ.current = thumbQ.current.then(async () => {
          if (deadRef.current) return reject();
          try {
            const u = await renderToUrl(i, 150, 0.7);
            thumbsRef.current.set(i, u);
            resolve(u);
          } catch (e) {
            reject(e);
          }
        });
      });
    },
    [renderToUrl],
  );

  /* ───────── sound ───────── */
  const playFlip = useCallback(() => {
    if (!soundRef.current) return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = (audioRef.current ??= new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const len = Math.floor(ctx.sampleRate * 0.24);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let k = 0; k < len; k++) {
        const t = k / len;
        d[k] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.4) * (t < 0.08 ? t / 0.08 : 1);
      }
      const s = ctx.createBufferSource();
      s.buffer = buf;
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = 2600;
      f.Q.value = 0.55;
      const g = ctx.createGain();
      g.gain.value = 0.32;
      s.connect(f);
      f.connect(g);
      g.connect(ctx.destination);
      s.start();
    } catch {
      /* audio unavailable */
    }
  }, []);

  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  /* ───────── 1. load the PDF ───────── */
  useEffect(() => {
    deadRef.current = false;
    let task: { destroy: () => Promise<void> | void } | null = null;
    const urls = urlsRef.current;
    const thumbs = thumbsRef.current;
    const inflightSet = inflight.current;
    setReady(false);
    setMeta(null);
    setError("");
    setFileHref(src);
    setProgress(0);
    setCurrent(0);
    currentRef.current = 0;
    mainQ.current = Promise.resolve();
    thumbQ.current = Promise.resolve();

    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const resolvedSrc = (await getSamplePdfUrl(src)) ?? src;
        if (!deadRef.current) setFileHref(resolvedSrc);
        const loading = pdfjs.getDocument({ url: resolvedSrc });
        task = loading;
        loading.onProgress = (p: { loaded: number; total: number }) => {
          if (p.total && !deadRef.current) setProgress(Math.min(99, Math.round((p.loaded / p.total) * 100)));
        };
        const doc = await loading.promise;
        if (deadRef.current) {
          void loading.destroy();
          return;
        }
        docRef.current = doc;
        const first = await doc.getPage(1);
        const vp = first.getViewport({ scale: 1 });
        setProgress(100);
        setMeta({ pages: doc.numPages, ratio: vp.width / vp.height });
      } catch (e) {
        if (!deadRef.current) setError(e instanceof Error ? e.message : "Unable to load PDF");
      }
    })();

    return () => {
      deadRef.current = true;
      try {
        void task?.destroy();
      } catch {
        /* noop */
      }
      docRef.current = null;
      urls.forEach((u) => URL.revokeObjectURL(u));
      thumbs.forEach((u) => URL.revokeObjectURL(u));
      urls.clear();
      thumbs.clear();
      inflightSet.clear();
    };
  }, [src]);

  /* ───────── 2. build the book (also on zoom / single-page toggle) ───────── */
  useEffect(() => {
    if (!meta) return;
    const mount = mountRef.current;
    if (!mount) return;
    let cancelled = false;
    let pf: PF = null;

    (async () => {
      const mod = (await import("page-flip")) as unknown as { PageFlip?: unknown; default?: { PageFlip?: unknown } };
      const PageFlipCtor = (mod.PageFlip ?? mod.default?.PageFlip) as new (el: HTMLElement, s: object) => PF;
      if (cancelled) return;

      mount.replaceChildren();
      const el = document.createElement("div");
      el.className = "fb-el";
      mount.appendChild(el);

      const total = meta.pages;
      const els: HTMLDivElement[] = [];
      for (let i = 0; i < total; i++) {
        const d = document.createElement("div");
        d.className = "fb-page";
        if (i === 0 || i === total - 1) d.dataset.density = "hard";
        const img = document.createElement("img");
        img.alt = "";
        img.draggable = false;
        const u = urlsRef.current.get(i);
        if (u) img.src = u;
        d.appendChild(img);
        els.push(d);
      }
      pagesEls.current = els;

      const w = 500;
      const h = Math.round(w / meta.ratio);
      const width = mount.offsetWidth || 800;
      pf = new PageFlipCtor(el, {
        width: w,
        height: h,
        size: "stretch",
        minWidth: single ? Math.ceil(width / 2) + 2 : Math.round(350 * zoom),
        maxWidth: 3000,
        minHeight: 100,
        maxHeight: 5000,
        autoSize: false,
        showCover: true,
        usePortrait: true,
        drawShadow: true,
        maxShadowOpacity: 0.45,
        flippingTime: 850,
        startPage: Math.min(currentRef.current, total - 1),
        mobileScrollSupport: zoom > 1,
        showPageCorners: true,
      });
      pf.loadFromHTML(els);
      pfRef.current = pf;
      setPortrait(pf.getOrientation?.() === "portrait");

      pf.on("flip", (e: { data: number }) => {
        currentRef.current = e.data;
        setCurrent(e.data);
        ensureAround(e.data);
      });
      pf.on("changeState", (e: { data: string }) => {
        if (e.data === "flipping") playFlip();
      });
      pf.on("changeOrientation", (e: { data: string }) => setPortrait(e.data === "portrait"));

      const start = currentRef.current;
      await renderPage(start);
      ensureAround(start);
      if (zoom > 1 && scrollRef.current) {
        const s = scrollRef.current;
        s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2;
        s.scrollTop = (s.scrollHeight - s.clientHeight) / 2;
      }
      if (!cancelled) setReady(true);
    })().catch((e) => !cancelled && setError(e instanceof Error ? e.message : "Viewer error"));

    return () => {
      cancelled = true;
      try {
        pf?.destroy();
      } catch {
        /* noop */
      }
      pfRef.current = null;
      mount.replaceChildren();
    };
  }, [meta, single, zoom, ensureAround, renderPage, playFlip]);

  /* ───────── controls ───────── */
  const total = meta?.pages ?? 0;
  const goTo = useCallback((i: number) => {
    const pf = pfRef.current;
    if (!pf) return;
    const t = docRef.current?.numPages ?? 0;
    const n = Math.max(0, Math.min(t - 1, i));
    renderPage(n);
    renderPage(n + 1);
    pf.flip(n);
  }, [renderPage]);
  const next = () => pfRef.current?.flipNext();
  const prev = () => pfRef.current?.flipPrev();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const root = rootRef.current;
      if (!root) return;
      const t = e.target as HTMLElement | null;
      if (t && ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
      if (!(root.matches(":hover") || root.contains(document.activeElement) || document.fullscreenElement === root)) return;
      if (e.key === "ArrowRight") { e.preventDefault(); pfRef.current?.flipNext(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); pfRef.current?.flipPrev(); }
    };
    const onFs = () => setFs(document.fullscreenElement === rootRef.current);
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  const flash = (m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(""), 2200);
  };
  const toggleFs = () => {
    const root = rootRef.current;
    if (!root) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.requestFullscreen?.();
  };
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        flash("Link copied to clipboard");
      }
    } catch {
      /* cancelled */
    }
  };

  const label = !portrait && current > 0 && current < total - 1 ? `${current + 1}–${Math.min(current + 2, total)}` : `${current + 1}`;
  const atStart = current <= 0;
  const atEnd = portrait ? current >= total - 1 : current >= total - 2;

  return (
    <div ref={rootRef} className="fb" tabIndex={-1} aria-label={`${title} flip-book viewer`}>
      <div className="fb-stage">
        {/* thumbnails */}
        <aside className="fb-thumbs" data-open={thumbsOpen} aria-hidden={!thumbsOpen}>
          {meta &&
            thumbsOpen &&
            Array.from({ length: total }, (_, i) => (
              <Thumb key={i} i={i} ratio={meta.ratio} active={i === current || (!portrait && i === current + 1 && current > 0)} request={requestThumb} onGo={goTo} />
            ))}
        </aside>

        <div ref={scrollRef} className="fb-scroll" style={{ touchAction: zoom > 1 ? "pan-x pan-y" : undefined }}>
          <div className="fb-inner" style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}>
            <div ref={mountRef} className="fb-book" />
          </div>
        </div>

        {/* big side arrows */}
        <button className="fb-nav" style={{ left: thumbsOpen ? 168 : 0 }} onClick={prev} disabled={!ready || atStart} aria-label="Previous page">
          <Icon d={ICONS.prev} size={24} />
        </button>
        <button className="fb-nav" style={{ right: 0 }} onClick={next} disabled={!ready || atEnd} aria-label="Next page">
          <Icon d={ICONS.next} size={24} />
        </button>

        {/* loader */}
        {!ready && !error && (
          <div className="fb-loader" role="status">
            <svg className="mx-auto h-10 w-10 animate-spin text-tek-500" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity=".25" />
              <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span>Loading PDF {progress}%</span>
          </div>
        )}
        {error && (
          <div className="fb-loader">
            <p className="text-sm normal-case tracking-normal">The flip-book could not be loaded ({error}).</p>
            <a href={fileHref} className="btn btn-primary mx-auto" target="_blank" rel="noreferrer">Open the PDF directly</a>
          </div>
        )}

        {toast && <div className="absolute left-1/2 top-4 z-30 -translate-x-1/2 bg-ink-950/90 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/20">{toast}</div>}

        {/* toolbar */}
        <div className="fb-toolbar" role="toolbar" aria-label="Flip-book controls">
          <button className="fb-btn" aria-pressed={thumbsOpen} onClick={() => setThumbsOpen((v) => !v)} title="Toggle thumbnails"><Icon d={ICONS.thumbs} /></button>
          <span className="fb-sep" />
          <button className="fb-btn" onClick={() => goTo(0)} disabled={!ready || atStart} title="First page"><Icon d={ICONS.first} /></button>
          <button className="fb-btn" onClick={prev} disabled={!ready || atStart} title="Previous page"><Icon d={ICONS.prev} /></button>
          <form
            className="flex items-center gap-1.5 px-1 text-xs tabular-nums text-steel-200"
            onSubmit={(e) => {
              e.preventDefault();
              const n = parseInt(jump, 10);
              if (n) goTo(n - 1);
              setJump("");
            }}
          >
            <input
              value={jump}
              onChange={(e) => setJump(e.target.value.replace(/\D/g, ""))}
              placeholder={label}
              aria-label="Go to page"
              className="w-14 rounded bg-white/10 px-1 py-1.5 text-center text-white outline-none placeholder:text-white focus:ring-1 focus:ring-tek-500"
            />
            <span>/ {total || "–"}</span>
          </form>
          <button className="fb-btn" onClick={next} disabled={!ready || atEnd} title="Next page"><Icon d={ICONS.next} /></button>
          <button className="fb-btn" onClick={() => goTo(total - 1)} disabled={!ready || atEnd} title="Last page"><Icon d={ICONS.last} /></button>
          <span className="fb-sep" />
          <button className="fb-btn" onClick={() => setZoomIdx((z) => Math.max(0, z - 1))} disabled={zoomIdx === 0} title="Zoom out"><Icon d={ICONS.zoomOut} /></button>
          <button className="fb-btn" onClick={() => setZoomIdx((z) => Math.min(ZOOMS.length - 1, z + 1))} disabled={zoomIdx === ZOOMS.length - 1} title="Zoom in"><Icon d={ICONS.zoomIn} /></button>
          <button className="fb-btn" aria-pressed={single} onClick={() => setSingle((v) => !v)} title={single ? "Double-page mode" : "Single-page mode"}><Icon d={single ? ICONS.double : ICONS.single} /></button>
          <span className="fb-sep" />
          <button className="fb-btn" aria-pressed={sound} onClick={() => setSound((v) => !v)} title={sound ? "Turn sound off" : "Turn sound on"}><Icon d={sound ? ICONS.sound : ICONS.mute} /></button>
          <button className="fb-btn" onClick={share} title="Share"><Icon d={ICONS.share} /></button>
          <a className="fb-btn" href={fileHref} download={downloadName} title="Download PDF"><Icon d={ICONS.download} /></a>
          <button className="fb-btn" onClick={toggleFs} title={fs ? "Exit full screen" : "Full screen"}><Icon d={fs ? ICONS.exit : ICONS.full} /></button>
        </div>
      </div>
    </div>
  );
}
