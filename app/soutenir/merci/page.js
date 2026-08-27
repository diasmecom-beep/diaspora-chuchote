import Link from "next/link";

export const metadata = { title: "Merci", robots: { index: false } };

export default function MerciDonPage() {
  return (
    <div className="reveal mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <span className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--accent-ink)" }}>
        Soutenir
      </span>
      <h1 className="mt-3 font-serif text-3xl font-semibold">Merci.</h1>
      <p className="mt-3 text-lg text-ink-soft">
        Votre soutien fait vivre une information indépendante. Un reçu vous est envoyé par e-mail
        par Stripe.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-accent">Retour à l'accueil</Link>
        <Link href="/#newsletter" className="border border-paper-rule px-5 py-3 font-sans text-[0.8rem] font-bold uppercase tracking-[0.1em] hover:bg-paper-warm">
          S'abonner à la newsletter
        </Link>
      </div>
    </div>
  );
}
