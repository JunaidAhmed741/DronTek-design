"use client";

import { useEffect, useState } from "react";

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  return {
    d: Math.floor(ms / 86400000),
    h: Math.floor(ms / 3600000) % 24,
    m: Math.floor(ms / 60000) % 60,
    s: Math.floor(ms / 1000) % 60,
  };
}

export function Countdown({ to }: { to: string }) {
  const target = new Date(to).getTime();
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);
  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const cells: [string, number | undefined][] = [
    ["Days", t?.d],
    ["Hours", t?.h],
    ["Min", t?.m],
    ["Sec", t?.s],
  ];
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Countdown to DronTek Romania 2028">
      {cells.map(([l, v]) => (
        <div key={l} className="bg-white/5 px-2 py-3 text-center ring-1 ring-white/15 backdrop-blur sm:px-4">
          <div className="h-display text-3xl tabular-nums text-white sm:text-5xl">{v === undefined ? "––" : String(v).padStart(l === "Days" ? 3 : 2, "0")}</div>
          <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-tek-400">{l}</div>
        </div>
      ))}
    </div>
  );
}
