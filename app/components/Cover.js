import { Artwork } from "./Artwork";
import { photo } from "@/app/lib/photos";

// Image de couverture d'un article. Utilise la photo téléchargée si disponible,
// sinon le motif génératif Artwork. `alt` vide par défaut (texte porté par le titre voisin).
export function Cover({
  slug,
  seed,
  ratio = "16/10",
  className = "",
  alt = "",
  priority = false,
  label,
  credit = false,
}) {
  const p = photo(slug);

  if (!p) {
    return <Artwork seed={seed || slug} ratio={ratio} className={className} label={label} />;
  }

  return (
    <figure className="m-0">
      <div className={`relative overflow-hidden bg-paper-warm ${className}`} style={{ aspectRatio: ratio }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {label && (
          <span className="absolute bottom-2 left-3 rounded-sm bg-ink/75 px-1.5 py-0.5 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-paper">
            {label}
          </span>
        )}
      </div>
      {credit && (
        <figcaption className="mt-1.5 font-sans text-[0.7rem] text-ink-faint">
          Photo :{" "}
          <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            {p.credit} — {p.source}, {p.license}
          </a>
        </figcaption>
      )}
    </figure>
  );
}
