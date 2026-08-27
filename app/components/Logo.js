// Marque inspirée du logo : micro cerclé + ondes rouges.

export function LogoMark({ className = "", size = 34 }) {
  return (
    <svg
      viewBox="0 0 120 96"
      width={size * (120 / 96)}
      height={size}
      className={className}
      role="img"
      aria-label="La Diaspora Chuchote"
    >
      {/* ondes gauche */}
      <path d="M28 20 A44 44 0 0 0 28 76" fill="none" stroke="#E9331C" strokeWidth="7" strokeLinecap="round" />
      <path d="M15 12 A58 58 0 0 0 15 84" fill="none" stroke="#E9331C" strokeWidth="7" strokeLinecap="round" />
      {/* ondes droite */}
      <path d="M92 20 A44 44 0 0 1 92 76" fill="none" stroke="#E9331C" strokeWidth="7" strokeLinecap="round" />
      <path d="M105 12 A58 58 0 0 1 105 84" fill="none" stroke="#E9331C" strokeWidth="7" strokeLinecap="round" />
      {/* cercle micro */}
      <circle cx="60" cy="48" r="30" fill="none" stroke="currentColor" strokeWidth="7" />
      {/* capsule micro */}
      <rect x="52" y="30" width="16" height="30" rx="8" fill="currentColor" />
      {/* arceau */}
      <path d="M44 48 A16 16 0 0 0 76 48" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {/* pied */}
      <line x1="60" y1="64" x2="60" y2="72" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className = "", withMark = true, markColor = "text-ink" }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {withMark && <LogoMark className={markColor} size={30} />}
      <span className="font-serif font-semibold leading-none tracking-[-0.01em]">
        La Diaspora Chuchote
      </span>
    </span>
  );
}
