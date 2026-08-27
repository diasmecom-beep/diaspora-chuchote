import Link from "next/link";
import { getAgendaSubmission, hasDB } from "@/app/lib/db";

export const metadata = { title: "Événement soumis", robots: { index: false } };

export default async function AgendaMerciPage({ searchParams }) {
  const id = searchParams?.id;
  const paid = searchParams?.paye === "1";
  const ev = hasDB() && id ? await getAgendaSubmission(id) : null;

  return (
    <div className="reveal mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <span className="eyebrow eyebrow-accent">Agenda</span>
      <h1 className="mt-3 font-serif text-3xl font-semibold">
        {paid ? "Paiement confirmé" : "Événement soumis"}
      </h1>
      <p className="mt-3 text-lg text-ink-soft">
        {ev ? <>« {ev.title} » {ev.status === "published" ? "est en ligne." : "est en attente de validation."}</> : "Merci."}{" "}
        La rédaction vérifie chaque proposition sous 48 h ouvrées. Vous recevrez un e-mail à la
        publication ; l'événement paraîtra aussi dans la prochaine newsletter mensuelle.
      </p>
      {id && <p className="mt-2 font-sans text-[0.8rem] text-ink-faint">Référence : {id}</p>}
      <div className="mt-8">
        <Link href="/agenda" className="btn-accent">Voir l'agenda</Link>
      </div>
    </div>
  );
}
