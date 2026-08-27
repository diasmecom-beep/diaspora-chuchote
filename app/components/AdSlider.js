"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";

// slides: [{ id, house, title, text, ctaLabel, href, imageUrl, advertiser }]
export function AdSlider({ slides = [], slot = "leaderboard", ratio = "970 / 250" }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);
  const n = slides.length;

  const go = useCallback((next) => setI((cur) => (next + n) % n), [n]);

  useEffect(() => {
    if (n <= 1 || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    timer.current = setInterval(() => setI((c) => (c + 1) % n), 6500);
    return () => clearInterval(timer.current);
  }, [n, paused]);

  if (n === 0) return null;
  const s = slides[i];
  const isExternal = /^https?:\/\//.test(s.href || "");

  const Slide = (
    <div className="flex h-full w-full items-center gap-5 px-5 py-4 sm:px-7">
      {s.imageUrl ? (
        <img
          src={s.imageUrl}
          alt={s.title || "Publicité"}
          className="h-full w-full rounded-sm object-cover"
        />
      ) : (
        <>
          <div className="flex max-w-md flex-col justify-center">
            <p className="font-serif text-[clamp(1.05rem,2.4vw,1.5rem)] font-semibold leading-snug text-ink">
              {s.title}
            </p>
            {s.text && <p className="mt-1 text-[0.92rem] text-ink-soft">{s.text}</p>}
            {s.ctaLabel && (
              <span className="mt-2 inline-flex items-center gap-1.5 font-sans text-[0.75rem] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--accent-ink)" }}>
                {s.ctaLabel} <span aria-hidden="true">→</span>
              </span>
            )}
          </div>
          <svg viewBox="0 0 120 120" className="ml-auto hidden h-full w-auto shrink-0 opacity-[0.13] sm:block" aria-hidden="true">
            {[24, 40, 56, 72, 88].map((r, k) => (
              <circle key={k} cx="120" cy="60" r={r} fill="none" stroke="var(--accent)" strokeWidth={k === 0 ? 4 : 2} />
            ))}
          </svg>
        </>
      )}
    </div>
  );

  return (
    <div
      className="group relative overflow-hidden border border-paper-rule bg-paper-warm"
      style={{ aspectRatio: ratio }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carrousel"
      aria-label="Espace publicitaire"
    >
      <span className="absolute left-2 top-2 z-10 rounded-sm bg-ink/80 px-1.5 py-0.5 font-sans text-[0.58rem] uppercase tracking-[0.12em] text-paper">
        {s.house ? "La Diaspora Chuchote" : "Publicité"}
      </span>

      {isExternal ? (
        <a href={s.href} target="_blank" rel="noopener sponsored nofollow" className="block h-full w-full">
          {Slide}
        </a>
      ) : (
        <Link href={s.href || "/regie"} className="block h-full w-full">
          {Slide}
        </Link>
      )}

      {n > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(i - 1)}
            aria-label="Précédent"
            className="absolute left-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-paper/80 p-1.5 text-ink opacity-0 transition group-hover:opacity-100 sm:block"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            onClick={() => go(i + 1)}
            aria-label="Suivant"
            className="absolute right-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-paper/80 p-1.5 text-ink opacity-0 transition group-hover:opacity-100 sm:block"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
          </button>
          <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {slides.map((_, k) => (
              <button
                key={k}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Voir l'annonce ${k + 1}`}
                aria-current={k === i}
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: k === i ? "var(--accent)" : "rgba(21,39,49,0.25)" }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
