// Webhook Stripe : à la fin du paiement, la campagne passe en « pending_review ».

export const runtime = "nodejs";

import { stripe, hasStripe } from "@/app/lib/stripe";
import { hasDB, sql } from "@/app/lib/db";

export async function POST(request) {
  if (!hasStripe()) return new Response("stripe non configuré", { status: 503 });

  const sig = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const raw = await request.text();

  let event;
  try {
    event = secret
      ? stripe().webhooks.constructEvent(raw, sig, secret)
      : JSON.parse(raw);
  } catch (e) {
    return new Response(`signature invalide: ${e.message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed" && hasDB()) {
    const s = event.data.object;
    const campaignId = s.metadata?.campaign_id;
    const agendaId = s.metadata?.agenda_id;
    try {
      if (campaignId) {
        await sql()`
          update ad_campaigns
          set status = 'pending_review', stripe_payment_intent = ${s.payment_intent || null}
          where id = ${campaignId} and status in ('draft', 'pending_review')`;
      } else if (agendaId) {
        await sql()`
          update agenda_submissions
          set status = 'pending_review', stripe_payment_intent = ${s.payment_intent || null}
          where id = ${agendaId} and status in ('draft', 'pending_review')`;
      }
    } catch (e) {
      console.error("[stripe/webhook]", e.message);
    }
  }

  return Response.json({ received: true });
}
