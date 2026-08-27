import { ARTICLES } from "./lib/content";
import { VOLETS } from "./lib/volets";

const BASE = "https://diaspora-chuchote.vercel.app";

export default function sitemap() {
  const staticRoutes = [
    "", "/podcast", "/video", "/rejoindre", "/regie", "/soutenir",
    "/agenda/publier", "/a-propos", "/mentions-legales",
  ].map((p) => ({ url: `${BASE}${p}`, lastModified: new Date() }));
  const volets = VOLETS.map((v) => ({ url: `${BASE}/${v.slug}`, lastModified: new Date() }));
  const articles = ARTICLES.map((a) => ({
    url: `${BASE}/article/${a.slug}`,
    lastModified: new Date(a.date),
  }));
  return [...staticRoutes, ...volets, ...articles];
}
