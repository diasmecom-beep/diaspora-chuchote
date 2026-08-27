// Régie publicitaire - configuration des emplacements, grille tarifaire, publicités « maison ».

export const SLOTS = {
  leaderboard: {
    name: "Bannière haute",
    dims: "970 × 250 px (responsive)",
    ratio: "970 / 250",
    pricePerWeek: 320,
    desc: "En tête de la page d'accueil et des rubriques, juste sous la navigation. Visibilité maximale.",
  },
  inline: {
    name: "Encart au fil des articles",
    dims: "600 × 500 px",
    ratio: "6 / 5",
    pricePerWeek: 240,
    desc: "Intégré dans le fil de la page d'accueil, entre deux blocs éditoriaux.",
  },
  sidebar: {
    name: "Pavé colonne",
    dims: "300 × 300 px",
    ratio: "1 / 1",
    pricePerWeek: 180,
    desc: "Dans la colonne latérale des articles et des rubriques.",
  },
  footer: {
    name: "Bandeau de pied de page",
    dims: "970 × 130 px (responsive)",
    ratio: "970 / 130",
    pricePerWeek: 120,
    desc: "En bas de toutes les pages du site.",
  },
};

export const SLOT_KEYS = Object.keys(SLOTS);
export const DURATIONS = [1, 2, 4, 8, 12]; // semaines
export const VAT_RATE = 0.2;

export function durationDiscount(weeks) {
  if (weeks >= 12) return 0.2;
  if (weeks >= 8) return 0.15;
  if (weeks >= 4) return 0.1;
  return 0;
}

// Devis en euros (nombres entiers).
export function quote(slot, weeks) {
  const conf = SLOTS[slot];
  if (!conf || !DURATIONS.includes(Number(weeks))) return null;
  const w = Number(weeks);
  const gross = conf.pricePerWeek * w;
  const discount = durationDiscount(w);
  const ht = Math.round(gross * (1 - discount));
  const vat = Math.round(ht * VAT_RATE);
  return {
    slot,
    weeks: w,
    pricePerWeek: conf.pricePerWeek,
    gross,
    discountRate: discount,
    discountAmount: gross - ht,
    ht,
    vat,
    ttc: ht + vat,
  };
}

export function euro(n) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
}

export function addWeeks(dateStr, weeks) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + weeks * 7);
  return d;
}

// Publicités « maison » affichées quand aucune campagne payante n'occupe l'emplacement.
export function houseAds() {
  return [
    {
      id: "house-newsletter",
      house: true,
      title: "Le brief, chaque matin",
      text: "L'actualité qui compte pour les diasporas africaines et afrodescendantes.",
      ctaLabel: "S'abonner à la newsletter",
      href: "/#newsletter",
      imageUrl: "/ads/house-newsletter.jpg",
    },
    {
      id: "house-jri",
      house: true,
      title: "JRI, journalistes, photographes : rejoignez la rédaction",
      text: "Piges et collaborations régulières, partout où vivent les diasporas.",
      ctaLabel: "Déposer une candidature",
      href: "/rejoindre",
      imageUrl: "/ads/house-jri.jpg",
    },
    {
      id: "house-regie",
      house: true,
      title: "Votre marque, ici",
      text: "Réservez cet emplacement en ligne : format, durée, paiement et facture automatiques.",
      ctaLabel: "Réserver un espace",
      href: "/regie",
      imageUrl: "/ads/house-regie.jpg",
    },
  ];
}
