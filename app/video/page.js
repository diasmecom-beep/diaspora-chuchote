import { VIDEOS, formatDate } from "@/app/lib/content";
import { Artwork } from "@/app/components/Artwork";

export const metadata = {
  title: "Vidéo",
  description:
    "Les formats vidéo de La Diaspora Chuchote : reportages courts, explainers, verticales sous-titrées, pensés pour le mobile.",
};

export default function VideoPage() {
  return (
    <div className="reveal">
      <header className="border-b border-paper-rule">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h1 className="font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-semibold tracking-[-0.015em]">Vidéo</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            Des formats courts, sous-titrés, tournés sur le terrain. Verticaux pour le partage, horizontaux pour le fond.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((v) => (
            <article key={v.slug} id={v.slug} className="group scroll-mt-24">
              <div className="relative mb-3">
                <Artwork seed={v.slug} ratio="9/13" className="rounded-sm" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-paper/90 text-ink transition group-hover:scale-105">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
                <span className="absolute bottom-2 left-2 rounded-sm bg-ink/85 px-1.5 py-0.5 font-sans text-[0.65rem] uppercase tracking-[0.08em] text-paper">
                  {v.format}
                </span>
                <span className="absolute bottom-2 right-2 rounded-sm bg-ink/85 px-1.5 py-0.5 font-sans text-[0.65rem] text-paper">
                  {v.duration}
                </span>
              </div>
              <span className="font-sans text-[0.7rem] uppercase tracking-[0.06em] text-ink-faint">
                {formatDate(v.date)}
              </span>
              <h2 className="mt-1.5 font-serif text-lg font-semibold leading-snug">{v.title}</h2>
              <p className="mt-1.5 text-[0.92rem] text-ink-soft">{v.standfirst}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 font-sans text-[0.8rem] text-ink-faint">
          Le lecteur vidéo (streaming adaptatif, sous-titres, chapitres) sera branché sur Mux à la mise en production.
        </p>
      </div>
    </div>
  );
}
