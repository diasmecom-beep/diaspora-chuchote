// Télécharge des visuels pour les publicités « maison » (Wikimedia Commons, licences libres).
import { createWriteStream } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIR = path.join(ROOT, "public", "ads");
const UA = "diaspora-chuchote/1.0 (https://diaspora-chuchote.vercel.app; diasmecom@gmail.com)";

const WANT = {
  "house-newsletter": "newspapers stack reading",
  "house-jri": "photojournalist camera press",
  "house-regie": "billboard advertising city",
};

async function commons(q) {
  const u = new URL("https://commons.wikimedia.org/w/api.php");
  u.search = new URLSearchParams({
    action: "query", format: "json", generator: "search",
    gsrsearch: `filetype:bitmap ${q}`, gsrnamespace: "6", gsrlimit: "12",
    prop: "imageinfo", iiprop: "url|size|extmetadata|mime", iiurlwidth: "1400",
  }).toString();
  const r = await fetch(u, { headers: { "User-Agent": UA } });
  const j = await r.json();
  return Object.values(j.query?.pages || {})
    .map((p) => ({ title: p.title, ii: (p.imageinfo || [])[0] }))
    .filter((x) => x.ii?.thumburl && /image\/(jpeg|png)/.test(x.ii.mime) && (x.ii.width || 0) > (x.ii.height || 0) * 1.2);
}

await mkdir(DIR, { recursive: true });
const credits = {};
for (const [name, q] of Object.entries(WANT)) {
  const res = await commons(q);
  for (const r of res.slice(0, 6)) {
    try {
      const dest = path.join(DIR, `${name}.jpg`);
      const dl = await fetch(r.ii.thumburl, { headers: { "User-Agent": UA }, redirect: "follow" });
      await pipeline(dl.body, createWriteStream(dest));
      const md = r.ii.extmetadata || {};
      credits[name] = {
        credit: String((md.Artist || {}).value || "").replace(/<[^>]+>/g, "").trim() || "Auteur inconnu",
        license: String((md.LicenseShortName || {}).value || "CC"),
        sourceUrl: r.ii.descriptionurl,
      };
      console.log("✓", name, "←", q);
      break;
    } catch (e) {
      console.warn("retry", name, e.message);
    }
  }
  await new Promise((s) => setTimeout(s, 1200));
}
await writeFile(path.join(ROOT, "app", "lib", "ad-images.json"), JSON.stringify(credits, null, 2) + "\n");
console.log("crédits →", Object.keys(credits));
