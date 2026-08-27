import Link from "next/link";
import { hasDB, sql } from "@/app/lib/db";
import { ARTICLES } from "@/app/lib/content";
import { voletName } from "@/app/lib/volets";

export const dynamic = "force-dynamic";
export const metadata = { title: "Statistiques", robots: { index: false } };

const TITLE_BY_SLUG = Object.fromEntries(ARTICLES.map((a) => [a.slug, a.title]));

async function q(strings, ...vals) {
  try {
    return await sql()(strings, ...vals);
  } catch (e) {
    console.error("stats:", e.message);
    return [];
  }
}

export default async function StatsPage() {
  if (!hasDB()) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h1 className="font-serif text-3xl font-semibold">Statistiques</h1>
        <p className="mt-3 text-ink-soft">
          Base de données non configurée. Ajoutez <code>DATABASE_URL</code>, puis initialisez la base
          depuis <Link href="/admin" className="link-underline">/admin</Link>.
        </p>
        <p className="mt-2 font-sans text-[0.85rem] text-ink-faint">
          Un tableau de bord Vercel Web Analytics est aussi disponible dans le projet Vercel
          (Analytics), sans configuration.
        </p>
      </div>
    );
  }

  const [totals] = await q`
    select
      count(*) filter (where ts >= now() - interval '1 day')  as d1,
      count(*) filter (where ts >= now() - interval '7 days')  as d7,
      count(*) filter (where ts >= now() - interval '30 days') as d30,
      count(*) as all_time
    from pageviews`;

  const perDay = await q`
    select to_char(date_trunc('day', ts), 'YYYY-MM-DD') as day, count(*)::int as n
    from pageviews where ts >= now() - interval '30 days'
    group by 1 order by 1`;

  const topArticles = await q`
    select slug, count(*)::int as n
    from pageviews
    where kind = 'article' and ts >= now() - interval '30 days'
    group by slug order by n desc limit 15`;

  const topPages = await q`
    select path, count(*)::int as n
    from pageviews where ts >= now() - interval '30 days'
    group by path order by n desc limit 12`;

  const referrers = await q`
    select coalesce(ref_host, '(accès direct)') as src, count(*)::int as n
    from pageviews where ts >= now() - interval '30 days'
    group by 1 order by n desc limit 10`;

  const countries = await q`
    select coalesce(country, '?') as c, count(*)::int as n
    from pageviews where ts >= now() - interval '30 days'
    group by 1 order by n desc limit 10`;

  const devices = await q`
    select coalesce(device, '?') as d, count(*)::int as n
    from pageviews where ts >= now() - interval '30 days'
    group by 1 order by n desc`;

  const maxDay = Math.max(1, ...perDay.map((r) => r.n));
  const totalRef = referrers.reduce((s, r) => s + r.n, 0) || 1;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl font-semibold">Statistiques de fréquentation</h1>
        <Link href="/admin" className="font-sans text-[0.78rem] font-semibold uppercase tracking-[0.08em] link-underline">
          Régie →
        </Link>
      </div>
      <p className="mt-1 font-sans text-[0.8rem] text-ink-faint">
        Mesure interne, sans cookie ni donnée personnelle. Fenêtre : 30 derniers jours.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        {[
          ["Aujourd'hui", totals?.d1],
          ["7 jours", totals?.d7],
          ["30 jours", totals?.d30],
          ["Depuis le début", totals?.all_time],
        ].map(([label, n]) => (
          <div key={label} className="border border-paper-rule p-4">
            <p className="font-sans text-[0.68rem] uppercase tracking-[0.1em] text-ink-faint">{label}</p>
            <p className="mt-1 font-serif text-2xl font-semibold tabular-nums">{Number(n || 0).toLocaleString("fr-FR")}</p>
          </div>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ink-soft">Vues par jour</h2>
        {perDay.length === 0 ? (
          <p className="mt-2 text-ink-soft">Pas encore de données. Les vues s'enregistrent à chaque visite.</p>
        ) : (
          <div className="mt-3 flex h-32 items-end gap-1 border-b border-paper-rule">
            {perDay.map((r) => (
              <div key={r.day} className="group relative flex-1" title={`${r.day} : ${r.n}`}>
                <div style={{ height: `${(r.n / maxDay) * 100}%`, background: "var(--accent)" }} className="w-full min-h-[2px]" />
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ink-soft">Articles les plus lus</h2>
          <ol className="mt-3 space-y-2 text-[0.92rem]">
            {topArticles.length === 0 && <li className="text-ink-soft">-</li>}
            {topArticles.map((r, i) => (
              <li key={r.slug} className="flex gap-3">
                <span className="w-5 shrink-0 text-right font-sans tabular-nums text-ink-faint">{i + 1}</span>
                <Link href={`/article/${r.slug}`} className="flex-1 hover:text-ink">
                  {TITLE_BY_SLUG[r.slug] || r.slug}
                </Link>
                <span className="shrink-0 font-sans tabular-nums text-ink-soft">{r.n}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ink-soft">Pages les plus visitées</h2>
          <ol className="mt-3 space-y-2 font-sans text-[0.88rem]">
            {topPages.map((r) => (
              <li key={r.path} className="flex justify-between gap-3">
                <span className="truncate">{r.path}</span>
                <span className="shrink-0 tabular-nums text-ink-soft">{r.n}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ink-soft">Provenance</h2>
          <ul className="mt-3 space-y-1.5 font-sans text-[0.88rem]">
            {referrers.map((r) => (
              <li key={r.src}>
                <div className="flex justify-between"><span className="truncate">{r.src}</span><span className="tabular-nums text-ink-soft">{Math.round((r.n / totalRef) * 100)} %</span></div>
                <div className="mt-0.5 h-1.5 bg-paper-rule"><div style={{ width: `${(r.n / totalRef) * 100}%`, background: "var(--accent)" }} className="h-full" /></div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ink-soft">Pays &amp; appareils</h2>
          <div className="mt-3 flex flex-wrap gap-1.5 font-sans text-[0.8rem]">
            {countries.map((r) => (
              <span key={r.c} className="border border-paper-rule px-2 py-1">{r.c} <span className="text-ink-faint">{r.n}</span></span>
            ))}
          </div>
          <div className="mt-3 flex gap-1.5 font-sans text-[0.8rem]">
            {devices.map((r) => (
              <span key={r.d} className="border border-paper-rule px-2 py-1">{r.d} <span className="text-ink-faint">{r.n}</span></span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
