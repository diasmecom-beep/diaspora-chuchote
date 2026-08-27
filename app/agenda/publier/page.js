import Link from "next/link";
import { AgendaForm } from "./AgendaForm";

export const metadata = {
  title: "Publier un événement dans l'agenda",
  description:
    "Ajoutez vous-même votre événement (concert, exposition, conférence, rencontre) à l'agenda de La Diaspora Chuchote pour 25 €.",
};

const POINTS = [
  "Vous remplissez le formulaire et réglez 25 € en ligne.",
  "La rédaction vérifie que l'événement correspond à la ligne du média.",
  "Une fois validé, il paraît dans l'agenda du site jusqu'à la date de l'événement.",
  "Il est aussi repris dans la newsletter, une fois par mois, avec les autres annonces.",
];

export default function AgendaPublierPage() {
  return (
    <div className="reveal">
      <header className="border-b border-paper-rule">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <span className="eyebrow eyebrow-accent">Agenda</span>
          <h1 className="mt-2 font-serif text-[clamp(2rem,4.6vw,3rem)] font-semibold tracking-[-0.015em]">
            Publier un événement
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            Concert, exposition, conférence, rencontre associative : ajoutez votre événement à
            l'agenda pour un prix unique de <strong className="text-ink">25 €</strong>.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1fr_1.15fr]">
          <div>
            <div className="rule-head mb-5">
              <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">Comment ça marche</h2>
            </div>
            <ol className="space-y-4">
              {POINTS.map((p, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink font-sans text-[0.75rem] font-bold text-paper">
                    {i + 1}
                  </span>
                  <span className="text-[0.98rem] text-ink-soft">{p}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t border-paper-rule pt-6 font-sans text-[0.85rem] text-ink-faint">
              Événements refusés (hors sujet, commerciaux déguisés, contraires à la ligne) : le
              montant est remboursé. Pour un espace publicitaire, voyez{" "}
              <Link href="/regie" className="link-underline">l'espace annonceurs</Link>.
            </p>
          </div>
          <div>
            <div className="rule-head mb-5">
              <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">Votre événement</h2>
            </div>
            <AgendaForm />
          </div>
        </div>
      </section>
    </div>
  );
}
