import Link from "next/link";
import { getCampaign, hasDB } from "@/app/lib/db";
import { SLOTS, euro } from "@/app/lib/ads";
import { VisualUpload } from "./VisualUpload";

export const metadata = { title: "Réservation publicitaire", robots: { index: false } };

export default async function MerciPage({ searchParams }) {
  const id = searchParams?.id;
  const paid = searchParams?.paye === "1";
  const c = hasDB() && id ? await getCampaign(id) : null;

  return (
    <div className="reveal mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <span className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--accent-ink)" }}>
        Espace annonceurs
      </span>
      <h1 className="mt-3 font-serif text-3xl font-semibold">
        {paid ? "Paiement confirmé" : "Réservation enregistrée"}
      </h1>

      {id && <p className="mt-2 font-sans text-[0.85rem] text-ink-faint">Référence : {id}</p>}

      {c ? (
        <div className="mt-5 border border-paper-rule bg-paper-warm p-5 font-sans text-[0.9rem]">
          <p><strong>{c.advertiser_company}</strong> — {SLOTS[c.slot]?.name || c.slot}</p>
          <p className="text-ink-soft">{c.weeks} semaine(s), du {c.start_date} au {c.end_date}</p>
          <p className="text-ink-soft">{euro(c.price_ttc)} TTC</p>
          <p className="mt-1 text-ink-soft">Statut : {c.status}</p>
        </div>
      ) : (
        <p className="mt-4 text-ink-soft">
          {paid
            ? "Merci. Votre commande est enregistrée."
            : "Le paiement en ligne n'a pas abouti ou n'est pas encore activé. La régie vous recontacte pour finaliser."}
        </p>
      )}

      <div className="mt-8">
        <h2 className="font-serif text-xl font-semibold">Transmettez votre visuel</h2>
        <p className="mt-1 text-[0.95rem] text-ink-soft">
          {c ? `Format attendu : ${SLOTS[c.slot]?.dims}.` : ""} Il sera validé par la rédaction avant mise en ligne ;
          la facture est générée automatiquement dès validation.
        </p>
        <div className="mt-4">
          {id ? (
            <VisualUpload id={id} initialUrl={c?.creative_url || ""} />
          ) : (
            <p className="text-ink-soft">Référence de commande manquante.</p>
          )}
        </div>
      </div>

      <p className="mt-10">
        <Link href="/regie" className="link-underline">Retour à l'espace annonceurs</Link>
      </p>
    </div>
  );
}
