// Journalisation légère et anonyme des pages vues (aucun cookie, aucune donnée personnelle,
// referrer réduit au nom d'hôte). Sans base de données, ne fait rien.

export const runtime = "nodejs";

import { hasDB, sql } from "@/app/lib/db";

function classify(path) {
  if (path === "/" ) return { kind: "accueil", slug: null };
  const m = path.match(/^\/article\/([^/?#]+)/);
  if (m) return { kind: "article", slug: m[1] };
  const v = path.match(/^\/([a-z-]+)\/?$/);
  if (v) return { kind: "rubrique", slug: v[1] };
  return { kind: "autre", slug: null };
}

function refHost(ref) {
  if (!ref) return null;
  try {
    const h = new URL(ref).hostname.replace(/^www\./, "");
    return h.slice(0, 120) || null;
  } catch {
    return null;
  }
}

function device(ua = "") {
  if (/bot|crawl|spider|preview|monitor|lighthouse/i.test(ua)) return "bot";
  if (/Mobi|Android|iPhone|iPad/i.test(ua)) return "mobile";
  if (!ua) return null;
  return "desktop";
}

export async function POST(request) {
  if (!hasDB()) return Response.json({ ok: true, stored: false });

  let path;
  try {
    ({ path } = await request.json());
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (typeof path !== "string" || path.length > 300 || path.startsWith("/admin")) {
    return Response.json({ ok: true, stored: false });
  }

  const ua = request.headers.get("user-agent") || "";
  const dev = device(ua);
  if (dev === "bot") return Response.json({ ok: true, stored: false });

  const { kind, slug } = classify(path.split("?")[0]);
  const country =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    null;
  const ref = refHost(request.headers.get("referer"));

  try {
    await sql()`
      insert into pageviews (path, kind, slug, ref_host, country, device)
      values (${path.split("?")[0].slice(0, 300)}, ${kind}, ${slug}, ${ref}, ${country}, ${dev})`;
  } catch (e) {
    console.error("[track]", e.message);
  }
  return Response.json({ ok: true, stored: true });
}
