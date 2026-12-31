"use client";

import { useState } from "react";

type Provider = "youtube" | "vimeo";

/**
 * Privacy-friendly click-to-play embed for YouTube / Vimeo aftermovies.
 * Third-party player code is only loaded after the visitor presses play.
 */
export function VideoEmbed({ provider, id, title, autoPlay = false }: { provider: Provider; id: string; title: string; autoPlay?: boolean }) {
  const [play, setPlay] = useState(autoPlay);
  const src =
    provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`
      : `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`;
  const poster = provider === "youtube" ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-ink-950 ring-1 ring-black/10">
      {play ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button onClick={() => setPlay(true)} className="group absolute inset-0 grid place-items-center text-white" aria-label={`Play video: ${title}`}>
          {poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90" />
          ) : (
            <div className="bg-grid absolute inset-0 bg-gradient-to-br from-ink-700 to-ink-950" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/30" />
          <span className="relative grid h-20 w-20 place-items-center rounded-full bg-tek-500 shadow-xl shadow-black/40 transition group-hover:scale-110">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <span className="absolute bottom-3 left-4 right-4 text-left text-xs font-semibold uppercase tracking-widest text-steel-200">
            {provider === "youtube" ? "YouTube" : "Vimeo"} · {title}
          </span>
        </button>
      )}
    </div>
  );
}
