import { notFound } from "next/navigation";
import { getCampaign, hasDB } from "@/app/lib/db";
import { SLOTS, euro, durationDiscount } from "@/app/lib/ads";
import { LogoMark } from "@/app/components/Logo";
import { PrintButton } from "./PrintButton";

export const metadata = {
  title: "Facture",
  robots: { index: false, follow: false },
};

const EDITEUR = {
  nom: "La Diaspora Chuchote",
  adresse: "Adresse de l'éditeur - à compléter",
  siret: "SIRET - à compléter",
  tva: "TVA intracommunautaire - à compléter",
  email: "regie@ladiasporachuchote.com",
};

export default async function FacturePage({ params }) {
  if (!hasDB()) notFound();
  const c = await getCampaign(params.id);
  if (!c || !c.invoice_number) notFound();

  const conf = SLOTS[c.slot] || { name: c.slot, pricePerWeek: 0 };
  const disc = durationDiscount(c.weeks);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 print:py-0">
      <div className="mb-6 flex justify-end print:hidden">
        <PrintButton />
      </div>

      <div className="border border-paper-rule p-8 print:border-0 print:p-0">
        <div className="flex items-start justify-between border-b border-paper-rule pb-5">
          <div className="flex items-center gap-3">
            <LogoMark className="text-ink" size={40} />
            <div>
              <p className="font-serif text-lg font-semibold">{EDITEUR.nom}</p>
              <p className="font-sans text-[0.78rem] text-ink-soft">Régie publicitaire</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-serif text-2xl font-semibold">Facture</p>
            <p className="font-sans text-[0.85rem] text-ink-soft">{c.invoice_number}</p>
            <p className="font-sans text-[0.85rem] text-ink-soft">
              {new Date(c.invoice_issued_at || c.created_at).toLocaleDateString("fr-FR")}
            </p>
          </div>
        </div>

        <div className="grid gap-6 py-6 font-sans text-[0.85rem] sm:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-[0.1em] text-ink-faint">Émetteur</p>
            <p className="mt-1">{EDITEUR.nom}</p>
            <p className="text-ink-soft">{EDITEUR.adresse}</p>
            <p className="text-ink-soft">{EDITEUR.siret}</p>
            <p className="text-ink-soft">{EDITEUR.tva}</p>
            <p className="text-ink-soft">{EDITEUR.email}</p>
          </div>
          <div>
            <p className="font-semibold uppercase tracking-[0.1em] text-ink-faint">Client</p>
            <p className="mt-1">{c.advertiser_company || c.advertiser_name}</p>
            {c.billing_address && <p className="text-ink-soft">{c.billing_address}</p>}
            {c.siren && <p className="text-ink-soft">SIREN {c.siren}</p>}
            {c.vat_number && <p className="text-ink-soft">TVA {c.vat_number}</p>}
            <p className="text-ink-soft">{c.advertiser_email}</p>
          </div>
        </div>

        <table className="w-full border-collapse font-sans text-[0.88rem]">
          <thead>
            <tr className="border-y-2 border-ink text-left">
              <th className="py-2 pr-2 text-[0.7rem] uppercase tracking-[0.1em] text-ink-soft">Prestation</th>
              <th className="py-2 px-2 text-right text-[0.7rem] uppercase tracking-[0.1em] text-ink-soft">Qté</th>
              <th className="py-2 px-2 text-right text-[0.7rem] uppercase tracking-[0.1em] text-ink-soft">P.U. HT</th>
              <th className="py-2 pl-2 text-right text-[0.7rem] uppercase tracking-[0.1em] text-ink-soft">Total HT</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-paper-rule">
              <td className="py-3 pr-2">
                Espace publicitaire - {conf.name}
                <span className="block text-ink-soft">
                  Diffusion du {c.start_date} au {c.end_date}
                  {disc > 0 && <> . remise durée {Math.round(disc * 100)} %</>}
                </span>
              </td>
              <td className="py-3 px-2 text-right tabular-nums">{c.weeks} sem.</td>
              <td className="py-3 px-2 text-right tabular-nums">{euro(conf.pricePerWeek)}</td>
              <td className="py-3 pl-2 text-right tabular-nums">{euro(c.price_ht)}</td>
            </tr>
          </tbody>
          <tfoot className="font-sans">
            <tr>
              <td colSpan={3} className="py-1.5 pr-2 text-right text-ink-soft">Total HT</td>
              <td className="py-1.5 pl-2 text-right tabular-nums">{euro(c.price_ht)}</td>
            </tr>
            <tr>
              <td colSpan={3} className="py-1.5 pr-2 text-right text-ink-soft">TVA 20 %</td>
              <td className="py-1.5 pl-2 text-right tabular-nums">{euro(c.price_vat)}</td>
            </tr>
            <tr className="border-t-2 border-ink font-semibold">
              <td colSpan={3} className="py-2 pr-2 text-right">Total TTC</td>
              <td className="py-2 pl-2 text-right tabular-nums">{euro(c.price_ttc)}</td>
            </tr>
          </tfoot>
        </table>

        <p className="mt-6 font-sans text-[0.8rem] text-ink-soft">
          {c.stripe_payment_intent
            ? "Réglée par carte bancaire (Stripe). "
            : "En attente de règlement. "}
          Facture générée automatiquement après validation du visuel.
        </p>
        <p className="mt-1 font-sans text-[0.75rem] text-ink-faint">
          Document type - les coordonnées de l'éditeur sont à compléter avant mise en production.
        </p>
      </div>
    </div>
  );
}
