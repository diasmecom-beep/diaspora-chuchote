import { SoutenirForm } from "./SoutenirForm";

export const metadata = {
  title: "Soutenir",
  description:
    "Soutenez une information indépendante sur les diasporas africaines et afrodescendantes : don ponctuel ou soutien mensuel.",
};

const RAISONS = [
  {
    t: "Une information libre",
    d: "Pas de propriétaire à satisfaire, pas de sujet imposé par un annonceur. Vos dons financent le terrain, la vérification et la traduction.",
  },
  {
    t: "Un accès ouvert",
    d: "Nos articles restent lisibles par tous, sans mur payant. Le soutien de quelques-uns paie la lecture de tous les autres.",
  },
  {
    t: "Des voix qu'on entend peu",
    d: "Reportages dans les diasporas, sur le continent et dans les Caraïbes, là où les grands médias envoient rarement quelqu'un.",
  },
];

export default function SoutenirPage() {
  return (
    <div className="reveal">
      <header className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <span className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em] text-signal">
            Soutenir
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,4.6vw,3.2rem)] font-semibold leading-[1.08]">
            Ce média vit grâce à ses lecteurs
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-paper/75">
            La Diaspora Chuchote est indépendante et sans mur payant. Un don, ponctuel ou mensuel,
            garantit qu'elle le reste.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1fr_1.05fr]">
          <div>
            <div className="rule-head mb-6">
              <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">Pourquoi donner</h2>
            </div>
            <ul className="space-y-6">
              {RAISONS.map((r) => (
                <li key={r.t}>
                  <h3 className="font-serif text-lg font-semibold">{r.t}</h3>
                  <p className="mt-1 text-[0.98rem] text-ink-soft">{r.d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-paper-rule pt-6 font-sans text-[0.85rem] text-ink-faint">
              La structure éditrice et l'éligibilité éventuelle à une réduction d'impôt seront
              précisées avant la mise en production. Reçu envoyé par e-mail.
            </p>
          </div>

          <div>
            <div className="rule-head mb-6">
              <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">Faire un don</h2>
            </div>
            <SoutenirForm />
          </div>
        </div>
      </section>
    </div>
  );
}
