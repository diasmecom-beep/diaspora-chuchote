import { notFound } from "next/navigation";
import Link from "next/link";
import { LeadCard, MediumCard } from "@/app/components/ArticleCard";
import { Cover } from "@/app/components/Cover";
import { AdSlot } from "@/app/components/AdSlot";
import { VOLETS, getVolet } from "@/app/lib/volets";
import { articlesByVolet, eventRange, formatDate } from "@/app/lib/content";
import { publishedAgenda } from "@/app/lib/db";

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

function fmtRange(start, end) {
  const s = new Date(start);
  const opts = { day: "numeric", month: "long" };
  if (!end || end === start) return s.toLocaleDateString("fr-FR", { ...opts, year: "numeric" });
  return `${s.toLocaleDateString("fr-FR", opts)} - ${new Date(end).toLocaleDateString("fr-FR", { ...opts, year: "numeric" })}`;
}

async function AgendaList() {
  const editorial = articlesByVolet("agenda").map((e) => ({
    key: e.slug,
    sort: e.eventStart,
    when: eventRange(e),
    place: e.place,
    title: e.title,
    blurb: e.standfirst,
    extra: e.price,
    href: `/article/${e.slug}`,
    external: false,
  }));

  let submitted = [];
  try {
    submitted = (await publishedAgenda()).map((e) => ({
      key: e.id,
      sort: e.event_start,
      when: fmtRange(e.event_start, e.event_end),
      place: e.place,
      title: e.title,
      blurb: e.description,
      extra: e.category,
      href: e.link || null,
      external: !!e.link,
    }));
  } catch {
    submitted = [];
  }

  const all = [...editorial, ...submitted].sort((a, b) => new Date(a.sort) - new Date(b.sort));

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border border-paper-rule bg-paper-warm p-4">
        <p className="text-[0.95rem] text-ink-soft">
          Un événement à annoncer&nbsp;? Publiez-le vous-même pour 25 €. Il paraît ici et dans la
          newsletter mensuelle.
        </p>
        <Link href="/agenda/publier" className="btn-accent shrink-0 !py-2 !text-[0.75rem]">
          Publier un événement
        </Link>
      </div>

      <ul className="divide-y divide-paper-rule border-y border-paper-rule">
        {all.map((e) => {
          const Title = e.href ? (
            e.external ? (
              <a href={e.href} target="_blank" rel="noopener noreferrer" className="group-hover:link-underline">{e.title}</a>
            ) : (
              <Link href={e.href} className="group-hover:link-underline">{e.title}</Link>
            )
          ) : (
            <span>{e.title}</span>
          );
          return (
            <li key={e.key} className="group flex flex-col gap-3 py-6 sm:flex-row sm:gap-8">
              <div className="shrink-0 sm:w-44">
                <p className="font-serif text-lg font-semibold" style={{ color: "var(--accent-ink)" }}>{e.when}</p>
                <p className="font-sans text-[0.75rem] uppercase tracking-[0.06em] text-ink-faint">{e.place}</p>
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold">{Title}</h2>
                <p className="mt-1 text-[0.95rem] text-ink-soft">{e.blurb}</p>
                {e.extra && (
                  <p className="mt-2 font-sans text-[0.75rem] uppercase tracking-[0.06em] text-ink-faint">{e.extra}</p>
                )}
              </div>
            </li>
          );
        })}
        {all.length === 0 && <li className="py-6 text-ink-soft">Aucun événement pour l'instant.</li>}
      </ul>
    </>
  );
}

export default async function VoletPage({ params }) {
  const { volet } = params;
  const v = getVolet(volet);
  if (!v || !HANDLED.includes(volet)) notFound();

  const isAgenda = volet === "agenda";
  const isPortrait = volet === "portrait";
  const items = isAgenda ? [] : articlesByVolet(volet);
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

        {isAgenda && <AgendaList />}

        {!isAgenda && items.length === 0 && (
          <p className="text-ink-soft">Les premiers articles de cette rubrique arrivent bientôt.</p>
        )}

        {isPortrait && (
          <div className="grid gap-10 md:grid-cols-2">
            {articlesByVolet("portrait").map((a) => (
              <article key={a.slug} className="group">
                <Link href={`/article/${a.slug}`}>
                  <Cover slug={a.slug} ratio="4/3" className="mb-4 rounded-sm" />
                  {a.subject && <p className="eyebrow eyebrow-accent">{a.subject}</p>}
                  <h2 className="mt-1 font-serif text-2xl font-semibold leading-snug group-hover:link-underline">
                    {a.title}
                  </h2>
                  <p className="mt-2 text-ink-soft">{a.standfirst}</p>
                  <p className="mt-3 font-sans text-[0.75rem] uppercase tracking-[0.06em] text-ink-faint">
                    Par {a.author} . {formatDate(a.date)}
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
