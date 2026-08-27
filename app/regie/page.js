import { RegieForm } from "./RegieForm";
import { SLOTS, SLOT_KEYS, euro } from "@/app/lib/ads";

export const metadata = {
  title: "Espace annonceurs - réserver une publicité",
  description:
    "Réservez un espace publicitaire sur La Diaspora Chuchote en ligne : emplacement, format, période, durée, paiement sécurisé et facture automatique.",
};

const ETAPES = [
  "Vous choisissez l'emplacement, la période et la durée : le prix s'affiche en temps réel.",
  "Vous payez en ligne par carte (Stripe). La commande est enregistrée.",
  "Vous transmettez votre visuel ; la rédaction le valide (ligne éditoriale, format, lisibilité).",
  "Après validation, la campagne est programmée et votre facture est générée automatiquement.",
];

export default function RegiePage() {
  return (
    <div className="reveal">
      <header className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <span className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em] text-signal">
            Espace annonceurs
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,4.6vw,3.2rem)] font-semibold leading-[1.08]">
            Toucher les diasporas africaines et afrodescendantes
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-paper/75">
            Réservez votre espace en quelques minutes et touchez une audience engagée, des Caraïbes
            aux Amériques et à l'Europe, dans un contexte éditorial exigeant.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="rule-head mb-5">
              <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">Comment ça marche</h2>
            </div>
            <ol className="space-y-4">
              {ETAPES.map((e, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink font-sans text-[0.75rem] font-bold text-paper">
                    {i + 1}
                  </span>
                  <span className="text-[0.98rem] text-ink-soft">{e}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 border-t border-paper-rule pt-6">
              <h3 className="font-serif text-lg font-semibold">Grille tarifaire</h3>
              <table className="mt-3 w-full border-collapse font-sans text-[0.85rem]">
                <tbody>
                  {SLOT_KEYS.map((k) => (
                    <tr key={k} className="border-b border-paper-rule">
                      <td className="py-2 pr-2">{SLOTS[k].name}<span className="block text-ink-faint">{SLOTS[k].dims}</span></td>
                      <td className="py-2 pl-2 text-right tabular-nums">{euro(SLOTS[k].pricePerWeek)}<span className="block text-ink-faint">/ semaine</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 font-sans text-[0.78rem] text-ink-faint">
                Remises : -10 % dès 4 semaines, -15 % dès 8, -20 % dès 12. Prix hors taxes, TVA 20 % en sus.
              </p>
            </div>

            <div className="mt-6 border-t border-paper-rule pt-6">
              <h3 className="font-serif text-lg font-semibold">Diffusion</h3>
              <p className="mt-1 text-[0.95rem] text-ink-soft">
                Votre espace s'affiche sur le site pendant toute la période retenue.{" "}
                <strong className="text-ink">
                  Chaque mois, la publicité et l'agenda sont également repris dans la newsletter
                </strong>{" "}
                envoyée à nos abonnés - une visibilité supplémentaire sans surcoût.
              </p>
            </div>

            <div className="mt-6 border-t border-paper-rule pt-6">
              <h3 className="font-serif text-lg font-semibold">Notre charte</h3>
              <p className="mt-1 text-[0.95rem] text-ink-soft">
                Publicités identifiées comme telles, jamais dans un sujet lié à l'annonceur. Nous
                refusons les contenus trompeurs, discriminatoires ou contraires à la ligne du média.
                Le visuel est validé avant toute mise en ligne.
              </p>
            </div>

            <div className="mt-6 border-t border-paper-rule pt-6">
              <h3 className="font-serif text-lg font-semibold">Un événement à annoncer&nbsp;?</h3>
              <p className="mt-1 text-[0.95rem] text-ink-soft">
                Publiez-le vous-même dans l'agenda pour <strong className="text-ink">25&nbsp;€</strong>,
                repris lui aussi dans la newsletter mensuelle.{" "}
                <a href="/agenda/publier" className="link-underline">Ajouter un événement</a>.
              </p>
            </div>
          </div>

          <div>
            <div className="rule-head mb-5">
              <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">Réserver un espace</h2>
            </div>
            <RegieForm />
          </div>
        </div>
      </section>
    </div>
  );
}
