// Réception d'une réservation d'espace publicitaire.
// 1. valide + recalcule le prix côté serveur
// 2. enregistre la campagne (si base configurée)
// 3. crée une session Stripe Checkout en mode test (si Stripe configuré)
// 4. renvoie l'URL de paiement, ou une référence de demande à défaut

export const runtime = "nodejs";

import { quote, SLOTS, DURATIONS, addWeeks } from "@/app/lib/ads";
import { hasDB, sql, shortId } from "@/app/lib/db";
import { hasStripe, stripe, siteUrl } from "@/app/lib/stripe";

function bad(msg, code = 422) {
  return Response.json({ error: msg }, { status: code });
}

export async function POST(request) {
  let d;
  try {
    d = await request.json();
  } catch {
    return bad("Requête invalide.", 400);
  }

  if (d.site) return Response.json({ ok: true }); // pot de miel

  const slot = String(d.slot || "");
  const weeks = Number(d.weeks || 0);
  const startDate = String(d.startDate || "");
  const company = String(d.company || "").trim();
  const email = String(d.email || "").trim();
  const contact = String(d.contact || "").trim();
  const clickUrl = String(d.clickUrl || "").trim();

  if (!SLOTS[slot]) return bad("Emplacement inconnu.");
  if (!DURATIONS.includes(weeks)) return bad("Durée non valide.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate)) return bad("Date de début non valide.");
  if (new Date(startDate) < new Date(new Date().toDateString())) return bad("La date de début doit être dans le futur.");
  if (!company || !contact) return bad("Société et contact requis.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad("E-mail non valide.");
  if (clickUrl && !/^https?:\/\//.test(clickUrl)) return bad("L'URL de destination doit commencer par http(s)://");

  const q = quote(slot, weeks);
  const endDate = addWeeks(startDate, weeks).toISOString().slice(0, 10);
  const id = shortId("ad");

  const record = {
    id,
    slot,
    weeks,
    startDate,
    endDate,
    company,
    email,
    contact,
    clickUrl,
    billing: String(d.billing || "").trim(),
    siren: String(d.siren || "").trim(),
    vatNumber: String(d.vatNumber || "").trim(),
    creativeUrl: String(d.creativeUrl || "").trim(),
    ...q,
  };

  if (hasDB()) {
    try {
      await sql()`
        insert into ad_campaigns
          (id, status, advertiser_name, advertiser_company, advertiser_email,
           billing_address, siren, vat_number, slot, weeks, start_date, end_date,
           price_ht, price_vat, price_ttc, click_url, creative_url)
        values
          (${id}, 'draft', ${contact}, ${company}, ${email},
           ${record.billing}, ${record.siren}, ${record.vatNumber}, ${slot}, ${weeks},
           ${startDate}, ${endDate}, ${q.ht}, ${q.vat}, ${q.ttc}, ${clickUrl || null},
           ${record.creativeUrl || null})`;
    } catch (e) {
      console.error("[regie/submit] db:", e.message);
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
              unit_amount: q.ttc * 100,
              product_data: {
                name: `Espace publicitaire - ${SLOTS[slot].name}`,
                description: `${weeks} semaine(s) à partir du ${startDate} . TVA 20 % incluse`,
              },
            },
          },
        ],
        metadata: { campaign_id: id, slot, weeks: String(weeks) },
        success_url: `${siteUrl()}/regie/merci?id=${id}&paye=1`,
        cancel_url: `${siteUrl()}/regie/merci?id=${id}&paye=0`,
      });

      if (hasDB()) {
        await sql()`update ad_campaigns set stripe_session_id = ${session.id} where id = ${id}`;
      }
      return Response.json({ checkoutUrl: session.url, id });
    } catch (e) {
      console.error("[regie/submit] stripe:", e.message);
      return bad("Le paiement est momentanément indisponible.", 502);
    }
  }

  // Ni Stripe : la demande est enregistrée / journalisée, traitée manuellement.
  if (!hasDB()) console.log("[regie/submit] demande reçue (ni base ni Stripe):", record);
  return Response.json({ ok: true, id, pendingSetup: true });
}
