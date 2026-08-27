// Don ponctuel ou soutien mensuel via Stripe Checkout.
export const runtime = "nodejs";

import { hasStripe, stripe, siteUrl } from "@/app/lib/stripe";

const MIN = 2;
const MAX = 5000;

export async function POST(request) {
  if (!hasStripe()) {
    return Response.json(
      { error: "Le paiement en ligne n'est pas encore activé. Réessayez bientôt." },
      { status: 503 }
    );
  }

  let d;
  try {
    d = await request.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  const monthly = d.mode === "month";
  const amount = Math.round(Number(d.amount));
  const email = typeof d.email === "string" && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email) ? d.email : undefined;

  if (!Number.isFinite(amount) || amount < MIN || amount > MAX) {
    return Response.json({ error: `Montant entre ${MIN} et ${MAX} €.` }, { status: 422 });
  }

  try {
    const session = await stripe().checkout.sessions.create({
      mode: monthly ? "subscription" : "payment",
      customer_email: email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: amount * 100,
            ...(monthly ? { recurring: { interval: "month" } } : {}),
            product_data: {
              name: monthly ? "Soutien mensuel - La Diaspora Chuchote" : "Don - La Diaspora Chuchote",
            },
          },
        },
      ],
      metadata: { kind: monthly ? "don_mensuel" : "don_ponctuel", amount: String(amount) },
      success_url: `${siteUrl()}/soutenir/merci?ok=1`,
      cancel_url: `${siteUrl()}/soutenir?annule=1`,
    });
    return Response.json({ checkoutUrl: session.url });
  } catch (e) {
    console.error("[dons/checkout]", e.message);
    return Response.json({ error: "Paiement momentanément indisponible." }, { status: 502 });
  }
}
