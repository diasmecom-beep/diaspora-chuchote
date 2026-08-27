// Liste des campagnes + actions de modération (valider / demander une correction / refuser).
export const runtime = "nodejs";

import { hasDB, sql, nextInvoiceNumber } from "@/app/lib/db";

export async function GET() {
  if (!hasDB()) return Response.json({ error: "Aucune base configurée." }, { status: 503 });
  const rows = await sql()`select * from ad_campaigns order by created_at desc limit 200`;
  return Response.json({ campaigns: rows });
}

export async function POST(request) {
  if (!hasDB()) return Response.json({ error: "Aucune base configurée." }, { status: 503 });
  const { id, action, note } = await request.json();
  if (!id || !action) return Response.json({ error: "Paramètres manquants." }, { status: 422 });

  const rows = await sql()`select * from ad_campaigns where id = ${id} limit 1`;
  const c = rows[0];
  if (!c) return Response.json({ error: "Campagne introuvable." }, { status: 404 });

  if (action === "approve") {
    let invoice = c.invoice_number;
    if (!invoice) invoice = await nextInvoiceNumber();
    await sql()`
      update ad_campaigns
      set status = 'scheduled',
          review_note = ${note || null},
          invoice_number = ${invoice},
          invoice_issued_at = coalesce(invoice_issued_at, now())
      where id = ${id}`;
    return Response.json({ ok: true, status: "scheduled", invoice });
  }

  if (action === "changes") {
    await sql()`update ad_campaigns set status = 'changes_requested', review_note = ${note || null} where id = ${id}`;
    return Response.json({ ok: true, status: "changes_requested" });
  }

  if (action === "reject") {
    await sql()`update ad_campaigns set status = 'rejected', review_note = ${note || null} where id = ${id}`;
    return Response.json({ ok: true, status: "rejected" });
  }

  if (action === "mark_paid") {
    await sql()`update ad_campaigns set status = 'pending_review' where id = ${id} and status = 'draft'`;
    return Response.json({ ok: true, status: "pending_review" });
  }

  return Response.json({ error: "Action inconnue." }, { status: 422 });
}
