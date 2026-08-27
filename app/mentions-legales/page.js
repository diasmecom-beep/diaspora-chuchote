export const metadata = {
  title: "Mentions légales",
  description: "Mentions légales et informations sur l'éditeur de La Diaspora Chuchote.",
};

export default function MentionsPage() {
  return (
    <div className="reveal mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-[clamp(1.9rem,4.4vw,2.8rem)] font-semibold tracking-[-0.015em]">
        Mentions légales
      </h1>
      <div className="prose-article mt-8">
        <p>
          <strong>Éditeur.</strong> La Diaspora Chuchote - média d'information en ligne. Coordonnées
          de l'éditeur et du directeur de la publication à compléter avant la mise en production.
        </p>
        <p>
          <strong>Hébergement.</strong> Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.
        </p>
        <p>
          <strong>Contact rédaction.</strong>{" "}
          <a href="mailto:redaction@ladiasporachuchote.com" className="link-underline">redaction@ladiasporachuchote.com</a>
        </p>
        <p>
          <strong>Données personnelles.</strong> Les informations transmises via le formulaire de
          collaboration sont utilisées uniquement pour traiter votre proposition. Vous disposez d'un
          droit d'accès, de rectification et de suppression en écrivant à l'adresse ci-dessus.
        </p>
        <p>
          <strong>Propriété intellectuelle.</strong> Sauf mention contraire, les contenus publiés
          sont protégés. Toute reprise doit être accompagnée d'un crédit et d'un lien.
        </p>
        <p className="text-ink-faint">
          Document type - maquette de démonstration. À adapter avec les informations réelles de la
          structure éditrice.
        </p>
      </div>
    </div>
  );
}
