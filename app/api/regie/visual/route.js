// L'annonceur transmet (ou met à jour) son visuel après paiement.
export const runtime = "nodejs";

import { hasDB, sql, getCampaign } from "@/app/lib/db";

export async function POST(request) {
  const { id, creativeUrl, clickUrl } = await request.json();
  if (!id || !creativeUrl) return Response.json({ error: "Visuel manquant." }, { status: 422 });
  if (!/^https?:\/\//.test(creativeUrl)) return Response.json({ error: "URL de visuel non valide." }, { status: 422 });
  if (!hasDB()) return Response.json({ ok: true, note: "Base non configurée : visuel non enregistré." });

  const c = await getCampaign(id);
  if (!c) return Response.json({ error: "Campagne introuvable." }, { status: 404 });

  const nextStatus = ["draft", "pending_review", "changes_requested"].includes(c.status)
    ? "pending_review"
    : c.status;

  await sql()`
    update ad_campaigns
    set creative_url = ${creativeUrl},
        click_url = coalesce(${clickUrl || null}, click_url),
        status = ${nextStatus}
    where id = ${id}`;

  return Response.json({ ok: true, status: nextStatus });
}
