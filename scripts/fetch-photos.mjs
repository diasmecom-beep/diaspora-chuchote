// Récupère une photo libre (Wikimedia Commons) pour chaque article et la télécharge
// dans public/veille/<slug>.jpg. Écrit les crédits dans app/lib/photos.json.
//
//   node scripts/fetch-photos.mjs [--force] [--only=slug1,slug2]
//
// Aucune clé d'API requise. Images sous licences Creative Commons / domaine public.

import { readFile, writeFile, mkdir, access, stat } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "veille");
const CREDITS = path.join(ROOT, "app", "lib", "photos.json");
const FORCE = process.argv.includes("--force");
const ONLY = (process.argv.find((a) => a.startsWith("--only=")) || "").slice(7).split(",").filter(Boolean);
const CONTACT = process.env.FETCH_PHOTOS_CONTACT || "";
const UA = `diaspora-chuchote/1.0 (https://diaspora-chuchote.vercel.app${CONTACT ? "; " + CONTACT : ""})`;

// Termes de recherche Wikimedia Commons par slug (sinon : tags puis titre).
const QUERIES = {
  "benimana-rwanda-oscars-2027-selection": "Kigali film screening cinema",
  "petitot-martinique-cassation-rejuge-basse-terre": "Fort-de-France courthouse Martinique",
  "africa-aipreneur-prize-2027-candidatures": "Kigali technology conference",
  "nigeria-infirmiers-royaume-uni-recul-recrutement-2026": "nurse hospital ward UK",
  "afrique-du-sud-wef-reunion-speciale-reportee-2028": "Cape Town convention centre",
  "nahel-cassation-requalification-2026": "courthouse France building",
  "miss-univers-2025-polemiques-olivia-yace": "beauty pageant stage",
  "ouragan-melissa-caraibes-reconstruction": "hurricane damage Caribbean",
  "deuxieme-decennie-ascendance-africaine-reparations": "United Nations General Assembly hall",
  "afrodescendants-amerique-latine-invisibilite-statistique": "Salvador Bahia Brazil street",
  "africa-next-awards-2026-excellence-diaspora": "award ceremony stage Paris",
  "commerce-intra-africain-230-milliards-2026": "Port of Abidjan containers",
  "croissance-afrique-2026-42-pourcent-resilience": "Nairobi skyline",
  "burkina-faso-diaspora-bond-224-millions": "Ouagadougou city",
  "transferts-argent-frais-8-pourcent-2026": "mobile money agent Africa",
  "immobilier-diaspora-premier-moteur-marche": "construction site Dakar",
  "entrepreneurs-franco-africains-reconnaissance-cese": "conference audience Paris",
  "europe-deux-millions-postes-vacants-talent-pool": "job fair Europe",
  "soignants-france-belgique-recrutement-afrique": "hospital corridor nurse",
  "afrique-francophone-poste-numerique-sur-trois-vacant": "coding school Africa",
  "etudiants-africains-france-ressources-877-euros": "Sorbonne university Paris students",
  "canada-immigration-francophone-afrique-cible-2026": "Montreal downtown",
  "municipales-2026-diaspora-vie-locale-france": "Mairie town hall France",
  "canada-cote-ivoire-corridor-commercial-2026": "Abidjan Plateau district",
  "startups-francophones-208-millions-t1-2026": "technology hub Lagos",
  "creation-diasporique-saison-2026-archipels": "contemporary African art exhibition",
  "opinion-diaspora-pas-un-guichet-un-investisseur": "African diaspora gathering",
  "agenda-conference-economique-africaine-abidjan": "Abidjan skyline",
  "agenda-african-digital-week-abidjan": "technology conference stage",
  "agenda-forum-investissement-industriel-dakar": "industrial zone Africa factory",
  "agenda-forum-affaires-ue-corridors-afrique-ouest": "West Africa highway truck",
  "portrait-boulanger-filiere-fonio": "artisan bakery bread",
  "podcast-ep-01-argent-de-la-maison": "family kitchen table",
  "podcast-ep-02-revenir-pour-de-bon": "Accra Ghana street",
  "podcast-ep-03-un-poste-a-pourvoir": "office interview desk",
  "video-franciser-son-prenom": "job interview office",
  "video-diaspora-bond-mode-emploi": "bank building Africa",
  "video-cours-de-danse-transmission": "African dance workshop",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function plain(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#0?39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

async function searchCommons(query, attempt = 0) {
  const u = new URL("https://commons.wikimedia.org/w/api.php");
  u.search = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrsearch: `filetype:bitmap ${query}`,
    gsrnamespace: "6",
    gsrlimit: "12",
    prop: "imageinfo",
    iiprop: "url|size|extmetadata|mime",
    iiurlwidth: "1400",
  }).toString();

  const res = await fetch(u, { headers: { "User-Agent": UA } });
  if ((res.status === 429 || res.status >= 500) && attempt < 3) {
    await sleep(3000 * (attempt + 1));
    return searchCommons(query, attempt + 1);
  }
  if (!res.ok) throw new Error(`Commons ${res.status}`);
  const json = await res.json();
  const pages = json.query?.pages || {};
  return Object.values(pages)
    .map((p) => ({ title: p.title, ii: (p.imageinfo || [])[0] }))
    .filter((x) => x.ii && x.ii.thumburl && /^image\/(jpeg|png|webp)$/.test(x.ii.mime))
    .filter((x) => (x.ii.width || 0) >= (x.ii.height || 0)); // paysage
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA }, redirect: "follow" });
  if (!res.ok || !res.body) throw new Error(`download ${res.status}`);
  await pipeline(res.body, createWriteStream(dest));
  const s = await stat(dest);
  if (s.size < 3000) throw new Error("fichier trop petit");
}

const exists = (p) => access(p).then(() => true).catch(() => false);

async function loadArticles() {
  const src = await readFile(path.join(ROOT, "app", "lib", "content.js"), "utf8");
  const slugs = [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  const titles = [...src.matchAll(/title:\s*"([^"]+)"/g)].map((m) => m[1]);
  const tags = [...src.matchAll(/tags:\s*\[([^\]]*)\]/g)].map((m) =>
    [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]).join(" ")
  );
  return slugs.map((slug, i) => ({ slug, title: titles[i] || "", tags: tags[i] || "" }));
}

const run = async () => {
  await mkdir(OUT_DIR, { recursive: true });
  let credits = (await exists(CREDITS)) ? JSON.parse(await readFile(CREDITS, "utf8")) : {};
  let articles = await loadArticles();
  if (ONLY.length) articles = articles.filter((a) => ONLY.includes(a.slug));

  for (const a of articles) {
    const dest = path.join(OUT_DIR, `${a.slug}.jpg`);
    if (!FORCE && (await exists(dest)) && credits[a.slug]) {
      console.log("· ok        ", a.slug);
      continue;
    }
    const query = QUERIES[a.slug] || a.tags || a.title;
    try {
      const results = await searchCommons(query);
      let ok = false;
      for (const r of results.slice(0, 6)) {
        try {
          await download(r.ii.thumburl, dest);
          const md = r.ii.extmetadata || {};
          credits[a.slug] = {
            credit: plain((md.Artist || {}).value) || "Auteur inconnu",
            license: plain((md.LicenseShortName || {}).value) || "CC",
            source: "Wikimedia Commons",
            sourceUrl: r.ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(r.title)}`,
            title: plain((md.ObjectName || {}).value) || r.title.replace(/^File:/, ""),
          };
          console.log("✓", a.slug, "←", query);
          ok = true;
          break;
        } catch {
          /* essaie le résultat suivant */
        }
      }
      if (!ok) console.warn("⚠ aucune image utilisable pour", a.slug, `(${query})`);
    } catch (e) {
      console.warn("✗", a.slug, e.message);
    }
    await writeFile(CREDITS, JSON.stringify(credits, null, 2) + "\n");
    await sleep(1200);
  }

  console.log(`\n${Object.keys(credits).length} crédits dans app/lib/photos.json`);
};

run();
