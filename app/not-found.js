import Link from "next/link";
import { LogoMark } from "./components/Logo";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <LogoMark className="text-ink" size={54} />
      <h1 className="mt-6 font-serif text-3xl font-semibold">Page introuvable</h1>
      <p className="mt-3 text-ink-soft">
        Cette adresse n'existe pas ou a été déplacée. Le reste de l'actualité vous attend en une.
      </p>
      <Link
        href="/"
        className="mt-6 bg-ink px-5 py-2.5 font-sans text-[0.8rem] font-bold uppercase tracking-[0.1em] text-paper hover:bg-signal"
      >
        Retour à l'accueil
      </Link>
    </div>
  );
}
