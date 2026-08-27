import data from "./photos.json";

// Renvoie la photo d'un article si elle existe (téléchargée par scripts/fetch-photos.mjs),
// avec ses crédits. Sinon null → le composant Cover retombe sur le motif Artwork.
export function photo(slug) {
  const c = data[slug];
  if (!c) return null;
  return {
    src: `/veille/${slug}.jpg`,
    credit: c.credit,
    license: c.license,
    source: c.source,
    sourceUrl: c.sourceUrl,
    title: c.title,
  };
}

export function creditLine(slug) {
  const p = photo(slug);
  if (!p) return null;
  return `Photo : ${p.credit} . ${p.source} . ${p.license}`;
}
