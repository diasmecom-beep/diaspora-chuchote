// Génère les gabarits (templates) SVG des emplacements publicitaires dans public/gabarits/.
//   node scripts/make-gabarits.mjs

import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIR = path.join(ROOT, "public", "gabarits");

const SLOTS = {
  leaderboard: { name: "Banniere haute", w: 970, h: 250 },
  inline: { name: "Encart au fil des articles", w: 600, h: 500 },
  sidebar: { name: "Pave colonne", w: 300, h: 300 },
  footer: { name: "Bandeau de pied de page", w: 970, h: 130 },
};

function svg(key, { name, w, h }) {
  const m = Math.round(Math.min(w, h) * 0.06); // marge de securite
  const crop = 14;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="#ffffff"/>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" fill="none" stroke="#152731" stroke-width="1"/>
  <rect x="${m}" y="${m}" width="${w - 2 * m}" height="${h - 2 * m}" fill="none" stroke="#E9331C" stroke-width="1" stroke-dasharray="6 5"/>
  <g stroke="#152731" stroke-width="1">
    <path d="M0 ${crop} H${crop} V0"/><path d="M${w} ${crop} H${w - crop} V0"/>
    <path d="M0 ${h - crop} H${crop} V${h}"/><path d="M${w} ${h - crop} H${w - crop} V${h}"/>
  </g>
  <text x="${w / 2}" y="${h / 2 - 6}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.max(14, Math.min(w, h) * 0.11)}" font-weight="700" fill="#152731">${w} × ${h} px</text>
  <text x="${w / 2}" y="${h / 2 + 16}" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#41525B">${name} — trait rouge = zone de sécurité</text>
  <text x="${m}" y="${h - Math.max(8, m / 2)}" font-family="Arial, sans-serif" font-size="9" fill="#7C8A91">Gabarit La Diaspora Chuchote — ${key} — export JPG ou PNG, &lt; 5 Mo, sans texte hors zone de sécurité</text>
</svg>
`;
}

await mkdir(DIR, { recursive: true });
for (const [key, conf] of Object.entries(SLOTS)) {
  const file = path.join(DIR, `${key}.svg`);
  await writeFile(file, svg(key, conf));
  console.log("✓", `public/gabarits/${key}.svg`, `(${conf.w}×${conf.h})`);
}
