import Link from "next/link";
import { LogoMark } from "./Logo";
import { FooterNewsletter } from "./FooterNewsletter";
import { NAV_PRIMARY, voletName } from "@/app/lib/volets";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-paper-rule bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="text-paper" size={38} />
            <span className="font-serif text-xl font-semibold">La Diaspora Chuchote</span>
          </div>
          <p className="mt-4 max-w-sm font-serif text-[0.98rem] italic text-paper/70">
            Le média qui vous parle et parle de vous.
          </p>
          <p className="mt-4 max-w-sm text-[0.9rem] text-paper/60">
            Information indépendante sur les diasporas africaines et afrodescendantes, et sur le continent.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-paper/50">
            Rubriques
          </h2>
          <ul className="mt-3 space-y-2 text-[0.92rem] text-paper/80">
            {NAV_PRIMARY.map((s) => (
              <li key={s}>
                <Link href={`/${s}`} className="hover:text-paper">{voletName(s)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-paper/50">
            Le média
          </h2>
          <ul className="mt-3 space-y-2 text-[0.92rem] text-paper/80">
            <li><Link href="/podcast" className="hover:text-paper">Podcast</Link></li>
            <li><Link href="/video" className="hover:text-paper">Vidéo</Link></li>
            <li><Link href="/agenda" className="hover:text-paper">Agenda</Link></li>
            <li><Link href="/agenda/publier" className="hover:text-paper">Publier un événement</Link></li>
            <li><Link href="/soutenir" className="hover:text-paper">Soutenir</Link></li>
            <li><Link href="/rejoindre" className="hover:text-paper">Rejoindre la rédaction</Link></li>
            <li><Link href="/regie" className="hover:text-paper">Espace annonceurs</Link></li>
            <li><Link href="/a-propos" className="hover:text-paper">À propos</Link></li>
            <li><Link href="/mentions-legales" className="hover:text-paper">Mentions légales</Link></li>
          </ul>
        </div>

        <FooterNewsletter />
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto max-w-6xl px-4 py-5 font-sans text-[0.72rem] uppercase tracking-[0.1em] text-paper/45 sm:px-6">
          © {new Date().getFullYear()} La Diaspora Chuchote - Maquette de démonstration
        </div>
      </div>
    </footer>
  );
}
