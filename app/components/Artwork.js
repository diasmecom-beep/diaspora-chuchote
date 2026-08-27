// Motif d'illustration génératif : arcs concentriques repris de l'onde du logo.
// Déterministe (à partir d'une graine) - aucune image externe.

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

export function Artwork({ seed = "dc", ratio = "16/10", className = "", label }) {
  const r = hash(seed);
  const r2 = hash(seed + "x");
  const cx = 18 + r * 30; // origine des ondes, à gauche
  const cy = 30 + r2 * 40;
  const arcs = [22, 34, 46, 58, 70];
  const rot = -12 + r * 24;

  return (
    <div
      className={`relative overflow-hidden bg-[var(--accent-wash)] ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g transform={`rotate(${rot} ${cx} ${cy})`}>
          {arcs.map((rad, i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={rad}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={i === 0 ? 2.4 : 1.1}
              strokeOpacity={0.14 + i * 0.13}
            />
          ))}
          <circle cx={cx} cy={cy} r={5} fill="var(--accent)" />
        </g>
        <line
          x1="0"
          y1="82"
          x2="100"
          y2="82"
          stroke="var(--accent)"
          strokeWidth="0.6"
          strokeOpacity="0.3"
        />
      </svg>
      {label && (
        <span className="absolute bottom-2 left-3 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]/70">
          {label}
        </span>
      )}
    </div>
  );
}
