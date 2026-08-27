import { RejoindreForm } from "./RejoindreForm";

export const metadata = {
  title: "Rejoindre la rédaction — JRI, journalistes, photographes",
  description:
    "La Diaspora Chuchote recrute des JRI, journalistes, pigistes, photographes et preneurs de son — reportage, enquête, vidéo, son — partout où vivent les diasporas africaines et afrodescendantes, et sur le continent.",
};

const ATTENTES = [
  {
    t: "Du terrain",
    d: "Nous privilégions le reportage, la rencontre, la vérification sur pièce. Les sujets naissent d'un lieu et de gens, pas d'un fil d'actualité.",
  },
  {
    t: "Une ligne claire",
    d: "Parler aux gens et parler d'eux : les diasporas africaines et afrodescendantes, des Caraïbes à l'Europe, et le continent, sans condescendance ni entre-soi.",
  },
  {
    t: "De l'indépendance",
    d: "Aucun sujet imposé par un annonceur. Un mur net entre la rédaction et les partenariats, écrit et public.",
  },
  {
    t: "Des voix d'ici et de là-bas",
    d: "Nous cherchons des signatures de Dakar, Bruxelles, Abidjan, Montréal, Paris, Douala, Genève — et d'ailleurs.",
  },
];

export default function RejoindrePage() {
  return (
    <div className="reveal">
      <header className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <span className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em] text-signal">
            Appel à candidatures
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,4.6vw,3.2rem)] font-semibold leading-[1.08]">
            JRI, journalistes, photographes : ce média s'écrit avec vous.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-paper/75">
            La Diaspora Chuchote se construit. Nous cherchons des journalistes reporters d'images,
            des rédacteurs, des photographes, des preneurs de son et des monteurs, en pige ou en
            collaboration régulière, pour couvrir la vie des diasporas africaines et afrodescendantes
            et l'actualité du continent.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="rule-head mb-6">
              <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">Ce que nous cherchons</h2>
            </div>
            <ul className="space-y-6">
              {ATTENTES.map((a) => (
                <li key={a.t}>
                  <h3 className="font-serif text-lg font-semibold">{a.t}</h3>
                  <p className="mt-1 text-[0.98rem] text-ink-soft">{a.d}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-paper-rule pt-6">
              <h3 className="font-serif text-lg font-semibold">Les conditions</h3>
              <p className="mt-1 text-[0.98rem] text-ink-soft">
                Piges rémunérées au barème de la profession, droits d'auteur respectés, frais de
                reportage pris en charge sur devis. Matériel JRI : le vôtre, ou fourni selon les
                sujets. Étudiant·es en journalisme bienvenu·es pour des stages encadrés.
              </p>
            </div>
          </div>

          <div>
            <div className="rule-head mb-6">
              <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">Formulaire de candidature</h2>
            </div>
            <RejoindreForm />
            <p className="mt-4 font-sans text-[0.8rem] text-ink-faint">
              Vous préférez l'e-mail&nbsp;? Écrivez à{" "}
              <a href="mailto:redaction@diaspora-chuchote.fr" className="link-underline">redaction@diaspora-chuchote.fr</a>{" "}
              avec « Candidature » en objet.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
