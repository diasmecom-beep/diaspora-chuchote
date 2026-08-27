import Link from "next/link";
import { LeadCard, MediumCard, BriefCard } from "./components/ArticleCard";
import { Cover } from "./components/Cover";
import { AdSlot } from "./components/AdSlot";
import { NewsletterCTA } from "./components/NewsletterCTA";
import {
  featured,
  latest,
  veille,
  articlesByVolet,
  PODCASTS,
  VIDEOS,
  formatDateShort,
  eventRange,
} from "./lib/content";

// Régénération périodique pour rafraîchir les espaces publicitaires servis par la base.
export const revalidate = 600;

function RuleHead({ children, href }) {
  return (
    <div className="rule-head mb-6">
      <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">
        {href ? <Link href={href}>{children}</Link> : children}
      </h2>
    </div>
  );
}

function VoletColumn({ slug, name }) {
  const items = articlesByVolet(slug).slice(0, 4);
  if (items.length === 0) return null;
  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between border-b-2 border-ink pb-2">
        <h3 className="font-serif text-lg font-semibold">{name}</h3>
        <Link href={`/${slug}`} className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.1em]" style={{ color: "var(--accent-ink)" }}>
          Tout →
        </Link>
      </div>
      <ul className="divide-y divide-paper-rule">
        {items.map((a) => (
          <li key={a.slug} className="group py-3 first:pt-0">
            <Link href={`/article/${a.slug}`} className="block">
              <p className="font-sans text-[0.68rem] uppercase tracking-[0.08em] text-ink-faint">
                {formatDateShort(a.date)} · {a.role?.replace(/^Veille · /, "") || name}
              </p>
              <p className="mt-0.5 font-serif text-[1.02rem] font-semibold leading-snug group-hover:link-underline">
                {a.title}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  const leads = featured("lead");
  const lead = leads[0] || latest(1)[0];
  const tops = featured("top").filter((a) => a.slug !== lead.slug).slice(0, 4);
  const briefs = [...featured("brief"), ...latest(24)]
    .filter((a, i, arr) => arr.findIndex((x) => x.slug === a.slug) === i)
    .filter((a) => a.slug !== lead.slug && !tops.some((t) => t.slug === a.slug))
    .slice(0, 6);
  const fil = latest(8);
  const veilleItems = veille(6);
  const agenda = articlesByVolet("agenda").slice(0, 3);

  return (
    <div className="reveal">
      {/* Fil en continu */}
      <div className="border-b border-paper-rule bg-paper-warm">
        <div className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2.5 sm:px-6">
          <span className="shrink-0 font-sans text-[0.68rem] font-bold uppercase tracking-[0.14em] text-signal">
            En continu
          </span>
          <ul className="flex items-center gap-5 whitespace-nowrap font-sans text-[0.8rem] text-ink-soft">
            {fil.map((a) => (
              <li key={a.slug} className="shrink-0">
                <Link href={`/article/${a.slug}`} className="hover:text-ink">
                  <span className="mr-1.5 text-ink-faint">{formatDateShort(a.date)}</span>
                  {a.title.length > 64 ? a.title.slice(0, 64) + "…" : a.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <AdSlot slot="leaderboard" />
      </div>

      {/* Une */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <RuleHead>À la une</RuleHead>
        <div className="grid gap-10 md:grid-cols-[1.9fr_1fr]">
          <div className="flex flex-col gap-10">
            <LeadCard a={lead} />
            {tops.length > 0 && (
              <div className="grid gap-8 border-t border-paper-rule pt-8 sm:grid-cols-2">
                {tops.slice(0, 2).map((a) => (
                  <MediumCard key={a.slug} a={a} />
                ))}
              </div>
            )}
          </div>
          <aside className="md:border-l md:border-paper-rule md:pl-8">
            <div className="rule-head mb-4">
              <h3 className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em]">Le reste de l'actualité</h3>
            </div>
            {briefs.map((a) => (
              <BriefCard key={a.slug} a={a} />
            ))}
          </aside>
        </div>

        {tops.length > 2 && (
          <div className="mt-10 grid gap-8 border-t border-paper-rule pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {tops.slice(2).map((a) => (
              <MediumCard key={a.slug} a={a} />
            ))}
          </div>
        )}
      </section>

      {/* La veille */}
      <section className="border-y border-paper-rule bg-paper-warm/60">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <RuleHead>La veille — l'essentiel, sourcé</RuleHead>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {veilleItems.map((a) => (
              <MediumCard key={a.slug} a={a} />
            ))}
          </div>
        </div>
      </section>

      {/* Économie & Emploi */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <RuleHead>Économie &amp; Emploi — les ponts entre les deux rives</RuleHead>
        <div className="grid gap-10 md:grid-cols-3">
          <VoletColumn slug="economie" name="Économie" />
          <VoletColumn slug="emploi" name="Emploi" />
          <VoletColumn slug="innovation" name="Innovation" />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
        <AdSlot slot="inline" className="mx-auto max-w-xl" />
      </div>

      {/* Podcast + Vidéo */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <RuleHead href="/podcast">Podcast</RuleHead>
            <ul className="space-y-5">
              {PODCASTS.slice(0, 3).map((p) => (
                <li key={p.slug} className="group flex gap-4">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-paper-rule text-signal">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                  <div>
                    <p className="font-sans text-[0.7rem] uppercase tracking-[0.1em] text-ink-faint">
                      Épisode {p.episode} · {p.duration}
                    </p>
                    <h3 className="font-serif text-lg font-semibold leading-snug group-hover:link-underline">
                      <Link href={`/podcast#${p.slug}`}>{p.title}</Link>
                    </h3>
                    <p className="mt-1 text-[0.9rem] text-ink-soft">{p.standfirst}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <RuleHead href="/video">Vidéo</RuleHead>
            <div className="grid gap-6 sm:grid-cols-2">
              {VIDEOS.slice(0, 2).map((v) => (
                <article key={v.slug} className="group">
                  <Link href={`/video#${v.slug}`} className="block">
                    <div className="relative mb-3">
                      <Cover slug={v.slug} ratio="9/12" className="rounded-sm" />
                      <span className="absolute inset-0 grid place-items-center">
                        <span className="grid h-11 w-11 place-items-center rounded-full bg-paper/90 text-ink">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                        </span>
                      </span>
                      <span className="absolute bottom-2 right-2 rounded-sm bg-ink/85 px-1.5 py-0.5 font-sans text-[0.65rem] text-paper">
                        {v.duration}
                      </span>
                    </div>
                    <h3 className="font-serif text-[0.98rem] font-semibold leading-snug group-hover:link-underline">
                      {v.title}
                    </h3>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Appel aux JRI / journalistes */}
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[1.6fr_1fr] md:items-center">
          <div>
            <span className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em] text-signal">
              Rejoindre la rédaction
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.7rem,3.5vw,2.5rem)] font-semibold leading-tight">
              JRI, journalistes, photographes : ce média s'écrit avec vous.
            </h2>
            <p className="mt-4 max-w-xl text-paper/75">
              Nous ouvrons des piges et des collaborations régulières — reportage, enquête, vidéo,
              son, photo — partout où vivent les diasporas africaines et afrodescendantes, et sur le continent.
              Candidature en ligne, réponse sous dix jours.
            </p>
          </div>
          <div className="md:justify-self-end">
            <Link href="/rejoindre" className="btn-accent">
              Déposer une candidature
            </Link>
          </div>
        </div>
      </section>

      {/* Agenda */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <RuleHead href="/agenda">Agenda</RuleHead>
        <div className="grid gap-6 sm:grid-cols-3">
          {agenda.map((e) => (
            <article key={e.slug} className="group flex gap-4 border border-paper-rule p-4">
              <div className="shrink-0 text-center">
                <div className="font-serif text-2xl font-semibold" style={{ color: "var(--accent-ink)" }}>
                  {new Date(e.eventStart).toLocaleDateString("fr-FR", { day: "2-digit" })}
                </div>
                <div className="font-sans text-[0.62rem] uppercase tracking-[0.1em] text-ink-faint">
                  {new Date(e.eventStart).toLocaleDateString("fr-FR", { month: "short" })}
                </div>
              </div>
              <div>
                <h3 className="font-serif text-[1.02rem] font-semibold leading-snug group-hover:link-underline">
                  <Link href={`/article/${e.slug}`}>{e.title}</Link>
                </h3>
                <p className="mt-1 font-sans text-[0.72rem] uppercase tracking-[0.05em] text-ink-soft">
                  {e.place}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <NewsletterCTA />

      {/* Bandeau pied publicitaire */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="mb-2 font-sans text-[0.62rem] uppercase tracking-[0.14em] text-ink-faint">Publicité</p>
        <AdSlot slot="footer" />
      </div>
    </div>
  );
}
