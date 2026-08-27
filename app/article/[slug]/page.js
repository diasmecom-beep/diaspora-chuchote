import { notFound } from "next/navigation";
import Link from "next/link";
import { Cover } from "@/app/components/Cover";
import { Byline } from "@/app/components/Byline";
import { MediumCard } from "@/app/components/ArticleCard";
import { AdSlot } from "@/app/components/AdSlot";
import { voletName } from "@/app/lib/volets";
import {
  ARTICLES,
  getArticle,
  articlesByVolet,
  eventRange,
} from "@/app/lib/content";

export const revalidate = 600;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }) {
  const a = getArticle(params.slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.standfirst,
    openGraph: { title: a.title, description: a.standfirst, type: "article" },
  };
}

export default function ArticlePage({ params }) {
  const a = getArticle(params.slug);
  if (!a) notFound();

  const related = articlesByVolet(a.volet)
    .filter((x) => x.slug !== a.slug)
    .slice(0, 3);

  return (
    <div className="reveal">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="mx-auto w-full max-w-3xl">
          <nav className="mb-6 flex items-center gap-2.5 font-sans text-[0.72rem] uppercase tracking-[0.1em] text-ink-faint">
            <Link href={`/${a.volet}`} className="hover:text-ink" style={{ color: "var(--accent-ink)" }}>
              {voletName(a.volet)}
            </Link>
            {a.kind === "veille" && (
              <>
                <span>·</span>
                <span>Veille sourcée</span>
              </>
            )}
          </nav>

          <h1 className="font-serif text-[clamp(1.9rem,4.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.015em]">
            {a.title}
          </h1>
          <p className="mt-4 font-serif text-xl text-ink-soft">{a.standfirst}</p>

          <div className="mt-5 border-y border-paper-rule py-3">
            <Byline author={a.author} role={a.role} date={a.date} reading={a.reading} city={a.city} />
          </div>

          {a.kind === "agenda" && a.eventStart && (
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 bg-[var(--accent-wash)] p-5 font-sans text-[0.85rem]">
              <dt className="font-semibold uppercase tracking-[0.08em] text-ink-faint">Quand</dt>
              <dd>{eventRange(a)}</dd>
              <dt className="font-semibold uppercase tracking-[0.08em] text-ink-faint">Où</dt>
              <dd>{a.place}</dd>
              {a.price && (
                <>
                  <dt className="font-semibold uppercase tracking-[0.08em] text-ink-faint">Tarif</dt>
                  <dd>{a.price}</dd>
                </>
              )}
            </dl>
          )}

          <div className="my-8">
            <Cover slug={a.slug} ratio="16/9" className="rounded-sm" alt={a.title} priority credit />
          </div>

          <div className="prose-article">
            {a.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {a.editorialNote && (
            <p className="mt-6 border-l-2 border-paper-rule pl-4 font-sans text-[0.85rem] italic text-ink-faint">
              {a.editorialNote}
            </p>
          )}

          {a.sources?.length > 0 && (
            <section className="mt-10 border-t border-paper-rule pt-5">
              <h2 className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Sources
              </h2>
              <p className="mt-1 font-sans text-[0.8rem] text-ink-faint">
                Synthèse rédigée par la rédaction à partir des publications suivantes.
              </p>
              <ol className="mt-3 space-y-2 font-sans text-[0.88rem]">
                {a.sources.map((s, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-ink-faint">{i + 1}.</span>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline break-words">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {a.tags?.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {a.tags.map((t) => (
                <span key={t} className="border border-paper-rule px-2.5 py-1 font-sans text-[0.72rem] uppercase tracking-[0.06em] text-ink-soft">
                  {t}
                </span>
              ))}
            </div>
          )}

          <footer className="mt-10 border-t border-paper-rule pt-5">
            <p className="font-serif text-[0.95rem] italic text-ink-soft">
              Une information à nous signaler, une précision à apporter&nbsp;?{" "}
              <Link href="/rejoindre" className="link-underline not-italic">Écrivez à la rédaction</Link>.
            </p>
          </footer>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-6">
            <p className="mb-2 font-sans text-[0.62rem] uppercase tracking-[0.14em] text-ink-faint">Publicité</p>
            <AdSlot slot="sidebar" />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-paper-rule bg-paper-warm/60">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="rule-head mb-6">
              <h2 className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.16em]">
                À lire aussi · {voletName(a.volet)}
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <MediumCard key={r.slug} a={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
