"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LogoMark } from "./Logo";
import { NAV_PRIMARY, NAV_FORMATS, voletName } from "@/app/lib/volets";

export function Header() {
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    );
  }, []);

  return (
    <header className="border-b border-paper-rule bg-paper">
      {/* Bandeau haut */}
      <div className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 font-sans text-[0.68rem] uppercase tracking-[0.12em] text-paper/70 sm:px-6">
          <span className="first-letter:uppercase" suppressHydrationWarning>{today || " "}</span>
          <div className="flex items-center gap-4">
            <Link href="/soutenir" className="text-signal hover:text-paper">Soutenir</Link>
            <Link href="/rejoindre" className="hidden hover:text-paper sm:inline">Rejoindre la rédaction</Link>
            <Link href="/regie" className="hidden hover:text-paper sm:inline">Annonceurs</Link>
          </div>
        </div>
      </div>

      {/* Masthead */}
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label="Accueil">
            <LogoMark className="text-ink" size={40} />
            <span className="font-serif text-[1.55rem] font-semibold leading-none tracking-[-0.015em] sm:text-[1.9rem]">
              La Diaspora Chuchote
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.14em] md:hidden"
            aria-expanded={open}
          >
            {open ? "Fermer" : "Menu"}
          </button>
        </div>
        <p className="mt-2 font-serif text-[0.98rem] italic text-ink-soft">
          Le média qui vous parle et parle de vous.
        </p>
      </div>

      {/* Navigation */}
      <nav
        className={`border-t border-paper-rule ${open ? "block" : "hidden"} md:block`}
        aria-label="Rubriques"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-y-1 px-4 py-3 font-sans text-[0.82rem] font-semibold uppercase tracking-[0.05em] sm:px-6 md:flex-row md:flex-wrap md:items-center md:gap-x-5 md:py-2.5">
          {NAV_PRIMARY.map((slug) => (
            <Link key={slug} href={`/${slug}`} className="py-1.5 hover:text-signal md:py-0">
              {voletName(slug)}
            </Link>
          ))}
          <span className="hidden h-3.5 w-px bg-paper-rule md:inline-block" />
          {NAV_FORMATS.map((f) => (
            <Link key={f.slug} href={f.href} className="py-1.5 text-ink-soft hover:text-signal md:py-0">
              {f.name}
            </Link>
          ))}
          <Link href="/soutenir" className="py-1.5 hover:text-signal md:py-0" style={{ color: "var(--accent-ink)" }}>
            Soutenir
          </Link>
        </div>
      </nav>
    </header>
  );
}
