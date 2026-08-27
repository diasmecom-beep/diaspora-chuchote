// Publication d'un événement dans l'agenda par le public - prix unique 25 € TTC.
export const runtime = "nodejs";

import { hasDB, sql, shortId } from "@/app/lib/db";
import { hasStripe, stripe, siteUrl } from "@/app/lib/stripe";

const PRICE = 25;

function bad(m, c = 422) {
  return Response.json({ error: m }, { status: c });
}

export async function POST(request) {
  let d;
  try {
    d = await request.json();
  } catch {
    return bad("Requête invalide.", 400);
  }
  if (d.site) return Response.json({ ok: true });

  const title = String(d.title || "").trim();
  const eventStart = String(d.eventStart || "");
  const eventEnd = String(d.eventEnd || "").trim();
  const place = String(d.place || "").trim();
  const description = String(d.description || "").trim();
  const link = String(d.link || "").trim();
  const email = String(d.email || "").trim();
  const category = String(d.category || "").trim();

  if (!title || title.length > 160) return bad("Titre requis (160 caractères max).");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventStart)) return bad("Date de début non valide.");
  if (new Date(eventStart) < new Date(new Date().toDateString())) return bad("La date doit être à venir.");
  if (eventEnd && !/^\d{4}-\d{2}-\d{2}$/.test(eventEnd)) return bad("Date de fin non valide.");
  if (!place) return bad("Lieu requis.");
  if (!description || description.length > 900) return bad("Description requise (900 caractères max).");
  if (link && !/^https?:\/\//.test(link)) return bad("Le lien doit commencer par http(s)://");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad("E-mail non valide.");

  const id = shortId("ev");

  if (hasDB()) {
    try {
      await sql()`
        insert into agenda_submissions
          (id, status, title, category, event_start, event_end, place, description, link, organizer_email, price_ttc)
        values
          (${id}, 'draft', ${title}, ${category || null}, ${eventStart}, ${eventEnd || null},
           ${place}, ${description}, ${link || null}, ${email}, ${PRICE})`;
    } catch (e) {
      console.error("[agenda/submit] db:", e.message);
      return bad("Enregistrement impossible pour le moment.", 500);
    }
  }

  if (hasStripe()) {
    try {
      const session = await stripe().checkout.sessions.create({
        mode: "payment",
        customer_email: email,
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: "eur",
              unit_amount: PRICE * 100,
              product_data: {
                name: "Publication d'un événement dans l'agenda",
                description: `${title} - ${eventStart}`,
              },
            },
          },
        ],
        metadata: { agenda_id: id },
        success_url: `${siteUrl()}/agenda/publier/merci?id=${id}&paye=1`,
        cancel_url: `${siteUrl()}/agenda/publier?annule=1`,
      });
      if (hasDB()) await sql()`update agenda_submissions set stripe_session_id = ${session.id} where id = ${id}`;
      return Response.json({ checkoutUrl: session.url, id });
    } catch (e) {
      console.error("[agenda/submit] stripe:", e.message);
      return bad("Le paiement est momentanément indisponible.", 502);
    }
  }

  if (!hasDB()) console.log("[agenda/submit] reçu (ni base ni Stripe):", { id, title });
  return Response.json({ ok: true, id, pendingSetup: true });
}
