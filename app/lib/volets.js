// Volets éditoriaux. « topic » = rubrique, « format » = format.

export const VOLETS = [
  { slug: "societe", name: "Société", kind: "topic", blurb: "Ce qui traverse nos vies, des Caraïbes aux Amériques et à l'Europe : familles, quartiers, papiers, écoles, discriminations, catastrophes, réussites." },
  { slug: "economie", name: "Économie", kind: "topic", blurb: "Croissance, commerce, investissement, transferts : l'argent qui circule entre les deux rives et les ponts qui se construisent." },
  { slug: "emploi", name: "Emploi", kind: "topic", blurb: "Métiers en tension, recrutement international, mobilité, formation : les opportunités de travail entre l'Afrique, l'Europe et le Canada." },
  { slug: "politique", name: "Politique", kind: "topic", blurb: "Décisions, élections, débats et controverses qui engagent les diasporas africaines et afrodescendantes, ici comme sur le continent." },
  { slug: "culture", name: "Culture", kind: "topic", blurb: "Musique, cinéma, lettres, cuisine, mode : les récits que les diasporas écrivent et font circuler." },
  { slug: "sport", name: "Sport", kind: "topic", blurb: "Des sélections nationales aux clubs de quartier, le sport comme appartenance." },
  { slug: "innovation", name: "Innovation", kind: "topic", blurb: "Tech, sciences, énergie, santé : celles et ceux qui construisent, entre les continents." },
  { slug: "opinions", name: "Opinions", kind: "topic", blurb: "Tribunes et débats. Des voix engagées, signées, assumées." },
  { slug: "portrait", name: "Portrait", kind: "format", blurb: "Une personne, une trajectoire. Le média qui parle de vous, un visage à la fois." },
  { slug: "agenda", name: "Agenda", kind: "format", blurb: "Forums, salons, concerts, expositions, conférences : les rendez-vous à ne pas manquer, datés." },
];

export const NAV_PRIMARY = ["societe", "economie", "emploi", "politique", "culture", "sport", "innovation", "opinions"];
export const NAV_FORMATS = [
  { slug: "portrait", name: "Portrait", href: "/portrait" },
  { slug: "agenda", name: "Agenda", href: "/agenda" },
  { slug: "podcast", name: "Podcast", href: "/podcast" },
  { slug: "video", name: "Vidéo", href: "/video" },
];

export function getVolet(slug) {
  return VOLETS.find((v) => v.slug === slug) || null;
}

export function voletName(slug) {
  return getVolet(slug)?.name || slug;
}
