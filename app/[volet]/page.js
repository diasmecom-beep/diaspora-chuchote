import { notFound } from "next/navigation";
import Link from "next/link";
import { LeadCard, MediumCard } from "@/app/components/ArticleCard";
import { Artwork } from "@/app/components/Artwork";
import { AdSlot } from "@/app/components/AdSlot";
import { VOLETS, getVolet } from "@/app/lib/volets";
import { articlesByVolet, eventRange, formatDate } from "@/app/lib/content";

export const revalidate = 600;

const HANDLED = VOLETS.map((v) => v.slug);

export function generateStaticParams() {
  return HANDLED.map((volet) => ({ volet }));
}

export function generateMetadata({ params }) {
  const v = getVolet(params.volet);
  if (!v) return {};
  return { title: v.name, description: v.blurb };
}

export default function VoletPage({ params }) {
  const { volet } = params;
  const v = getVolet(volet);
  if (!v || !HANDLED.includes(volet)) notFound();

  const items = articlesByVolet(volet);
  const isAgenda = volet === "agenda";
  const isPortrait = volet === "portrait";
  const [lead, ...rest] = items;

  return (
    <div className="reveal">
      <header className="border-b border-paper-rule">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h1 className="font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-semibold tracking-[-0.015em]">
            {v.name}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">{v.blurb}</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <AdSlot slot="leaderboard" className="mb-10" />

        {items.length === 0 && (
          <p className="text-ink-soft">Les premiers articles de cette rubrique arrivent bientôt.</p>
        )}

        {isAgenda && (
          <ul className="divide-y divide-paper-rule border-y border-paper-rule">
            {items.map((e) => (
              <li key={e.slug} className="group flex flex-col gap-3 py-6 sm:flex-row sm:gap-8">
                <div className="shrink-0 sm:w-44">
                  <p className="font-serif text-lg font-semibold" style={{ color: "var(--accent-ink)" }}>
                    {eventRange(e)}
                  </p>
                  <p className="font-sans text-[0.75rem] uppercase tracking-[0.06em] text-ink-faint">{e.place}</p>
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold group-hover:link-underline">
                    <Link href={`/article/${e.slug}`}>{e.title}</Link>
                  </h2>
                  <p className="mt-1 text-[0.95rem] text-ink-soft">{e.standfirst}</p>
                  {e.price && (
                    <p className="mt-2 font-sans text-[0.75rem] uppercase tracking-[0.06em] text-ink-faint">{e.price}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {isPortrait && (
          <div className="grid gap-10 md:grid-cols-2">
            {items.map((a) => (
              <article key={a.slug} className="group">
                <Link href={`/article/${a.slug}`}>
                  <Artwork seed={a.slug} ratio="4/3" className="mb-4 rounded-sm" label={a.city} />
                  {a.subject && <p className="eyebrow eyebrow-accent">{a.subject}</p>}
                  <h2 className="mt-1 font-serif text-2xl font-semibold leading-snug group-hover:link-underline">
                    {a.title}
                  </h2>
                  <p className="mt-2 text-ink-soft">{a.standfirst}</p>
                  <p className="mt-3 font-sans text-[0.75rem] uppercase tracking-[0.06em] text-ink-faint">
                    Par {a.author} · {formatDate(a.date)}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        )}

        {!isAgenda && !isPortrait && items.length > 0 && (
          <>
            <LeadCard a={lead} />
            <div className="mt-10 grid gap-8 border-t border-paper-rule pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) => (
                <MediumCard key={a.slug} a={a} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
