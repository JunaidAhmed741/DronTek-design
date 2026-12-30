export function LogoMark({ size = 40, spin = false }: { size?: number; spin?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {/* arms */}
      <path d="M24 24 9 9M24 24l15-15M24 24 9 39M24 24l15 15" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
      {/* rotors */}
      {[
        [9, 9],
        [39, 9],
        [9, 39],
        [39, 39],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="7" stroke="currentColor" strokeWidth="2" opacity="0.55" />
          <path className={spin ? "rotor" : undefined} d={`M${x - 6} ${y}h12`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {/* core */}
      <path d="M24 15 33 24 24 33 15 24Z" fill="#f26b1d" />
      <path d="M24 19.5 28.5 24 24 28.5 19.5 24Z" fill="#0a101c" />
    </svg>
  );
}

export function Logo({ light = false, size = 40 }: { light?: boolean; size?: number }) {
  return (
    <span className={`inline-flex items-center gap-3 ${light ? "text-white" : "text-ink-900"}`}>
      <LogoMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="h-display text-[26px] tracking-[0.04em]">
          Dron<span className="text-tek-500">Tek</span>
        </span>
        <span className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.32em] ${light ? "text-steel-300" : "text-steel-500"}`}>
          Romania · 2028
        </span>
      </span>
    </span>
  );
}
