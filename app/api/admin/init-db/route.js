// Crée les tables si besoin. Protégé par le middleware Basic Auth (/api/admin).
export const runtime = "nodejs";

import { hasDB, initSchema } from "@/app/lib/db";

export async function POST() {
  if (!hasDB()) return Response.json({ error: "Aucune base configurée." }, { status: 503 });
  try {
    await initSchema();
    return Response.json({ ok: true, message: "Schéma initialisé." });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}

export async function GET() {
  return Response.json({ hasDB: hasDB(), hint: "POST pour créer les tables." });
}
