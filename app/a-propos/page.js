import Link from "next/link";

export const metadata = {
  title: "À propos",
  description:
    "La Diaspora Chuchote : un média de veille et d'information indépendant pour les diasporas africaines et afrodescendantes, des Caraïbes aux Amériques et à l'Europe, et pour le continent.",
};

export default function AProposPage() {
  return (
    <div className="reveal mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-[clamp(2rem,4.6vw,3rem)] font-semibold tracking-[-0.015em]">À propos</h1>
      <p className="mt-4 font-serif text-xl text-ink-soft">Le média qui vous parle et parle de vous.</p>

      <div className="prose-article mt-8">
        <p>
          La Diaspora Chuchote est un média d'information et de veille en français, consacré aux
          diasporas africaines et aux communautés afrodescendantes — des Caraïbes aux Amériques et à
          l'Europe — et à l'actualité du continent qui les concerne. Il est né d'une communauté
          réunie sur les réseaux sociaux et se dote d'une plateforme qui lui appartient : page
          d'accueil, archives, formats longs, son et vidéo.
        </p>
        <h2>Notre ligne</h2>
        <p>
          Parler aux gens, et parler d'eux. Nous couvrons la société, l'économie, l'emploi, la
          politique, la culture, le sport et l'innovation. Une attention particulière est portée aux
          opportunités économiques et aux ponts entre les deux rives : commerce, investissement,
          recrutement, événements.
        </p>
        <h2>La veille</h2>
        <p>
          Une partie de nos contenus est de la veille : des synthèses rédigées par la rédaction à
          partir de sources identifiées, systématiquement citées en fin d'article. Nous ne
          reproduisons pas les articles d'origine ; nous les recoupons, les mettons en contexte et
          renvoyons vers eux.
        </p>
        <h2>Notre charte</h2>
        <p>
          Vérification des informations, séparation nette entre faits et opinions, droit de réponse
          garanti. Un mur infranchissable entre la rédaction et les partenariats commerciaux : aucun
          annonceur n'a de regard sur un sujet qui le concerne.
        </p>
        <h2>Nous rejoindre</h2>
        <p>
          JRI, journalistes, photographes, preneurs de son, monteurs : la rédaction se construit.{" "}
          <Link href="/rejoindre" className="link-underline">Déposez une candidature</Link>. Annonceurs :{" "}
          <Link href="/regie" className="link-underline">réservez un espace en ligne</Link>.
        </p>
        <p className="text-ink-faint">
          Ce site est une maquette de démonstration. Les portraits illustratifs sont signalés comme
          tels ; les articles de veille citent leurs sources.
        </p>
      </div>
    </div>
  );
}
