// Modération des événements soumis par le public.
export const runtime = "nodejs";

import { hasDB, sql, nextInvoiceNumber } from "@/app/lib/db";

export async function GET() {
  if (!hasDB()) return Response.json({ error: "Aucune base configurée." }, { status: 503 });
  const rows = await sql()`select * from agenda_submissions order by created_at desc limit 200`;
  return Response.json({ events: rows });
}

export async function POST(request) {
  if (!hasDB()) return Response.json({ error: "Aucune base configurée." }, { status: 503 });
  const { id, action, note } = await request.json();
  if (!id || !action) return Response.json({ error: "Paramètres manquants." }, { status: 422 });

  const rows = await sql()`select * from agenda_submissions where id = ${id} limit 1`;
  if (!rows[0]) return Response.json({ error: "Introuvable." }, { status: 404 });

  if (action === "publish") {
    let invoice = rows[0].invoice_number || (await nextInvoiceNumber());
    await sql()`
      update agenda_submissions
      set status = 'published', review_note = ${note || null}, invoice_number = ${invoice}
      where id = ${id}`;
    return Response.json({ ok: true, status: "published", invoice });
  }
  if (action === "reject") {
    await sql()`update agenda_submissions set status = 'rejected', review_note = ${note || null} where id = ${id}`;
    return Response.json({ ok: true, status: "rejected" });
  }
  if (action === "mark_paid") {
    await sql()`update agenda_submissions set status = 'pending_review' where id = ${id} and status = 'draft'`;
    return Response.json({ ok: true, status: "pending_review" });
  }
  return Response.json({ error: "Action inconnue." }, { status: 422 });
}
