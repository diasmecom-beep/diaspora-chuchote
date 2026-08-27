import { PODCASTS, formatDate } from "@/app/lib/content";
import { Cover } from "@/app/components/Cover";

export const metadata = {
  title: "Podcast",
  description:
    "Les récits sonores de La Diaspora Chuchote : argent, retour au pays, emploi. Le média qui vous parle et parle de vous.",
};

export default function PodcastPage() {
  return (
    <div className="reveal">
      <header className="border-b border-paper-rule">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h1 className="font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-semibold tracking-[-0.015em]">Podcast</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            Des récits sonores, enregistrés au plus près des voix. Un épisode toutes les deux semaines.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <ul className="divide-y divide-paper-rule border-y border-paper-rule">
          {PODCASTS.map((p) => (
            <li key={p.slug} id={p.slug} className="scroll-mt-24 py-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="relative w-full shrink-0 sm:w-44">
                  <Cover slug={p.slug} ratio="16/10" className="rounded-sm" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span
                      aria-label={`Écouter : ${p.title}`}
                      className="grid h-12 w-12 place-items-center rounded-full bg-signal text-paper"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                </div>
                <div>
                  <p className="font-sans text-[0.72rem] uppercase tracking-[0.1em] text-ink-faint">
                    Épisode {p.episode} · {p.duration} · {formatDate(p.date)}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold leading-snug">{p.title}</h2>
                  <p className="mt-2 text-ink-soft">{p.standfirst}</p>
                  {p.body?.map((para, i) => (
                    <p key={i} className="mt-2 text-[0.95rem] text-ink-soft">{para}</p>
                  ))}
                  {p.guests && (
                    <p className="mt-2 font-sans text-[0.75rem] uppercase tracking-[0.05em] text-ink-faint">{p.guests}</p>
                  )}
                  <div className="mt-4 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-paper-rule">
                    <div className="h-full w-1/3 bg-signal" />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-sans text-[0.8rem] text-ink-faint">
          Le lecteur audio sera branché sur l'hébergeur de podcast à la mise en production (RSS, Spotify, Apple, Deezer).
        </p>
      </div>
    </div>
  );
}
