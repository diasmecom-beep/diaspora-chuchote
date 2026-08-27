import Link from "next/link";
import { Artwork } from "./Artwork";
import { voletName } from "@/app/lib/volets";
import { formatDate } from "@/app/lib/content";

function href(a) {
  return `/article/${a.slug}`;
}

function Kicker({ a }) {
  return (
    <div className="mb-2 flex items-center gap-2.5">
      <span className="eyebrow eyebrow-accent">{a.role || voletName(a.volet)}</span>
      {a.sources?.length > 0 && (
        <span className="eyebrow text-ink-faint">Sourcé</span>
      )}
    </div>
  );
}

// Grande carte (une)
export function LeadCard({ a }) {
  return (
    <article className="group">
      <Link href={href(a)} className="block">
        <Artwork seed={a.slug} ratio="16/9" className="mb-4 rounded-sm" label={a.city} />
        <Kicker a={a} />
        <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold leading-[1.06] tracking-[-0.01em] group-hover:link-underline">
          {a.title}
        </h2>
        <p className="mt-3 text-lg text-ink-soft">{a.standfirst}</p>
      </Link>
    </article>
  );
}

// Carte medium avec vignette
export function MediumCard({ a }) {
  return (
    <article className="group">
      <Link href={href(a)} className="block">
        <Artwork seed={a.slug} ratio="16/10" className="mb-3 rounded-sm" />
        <Kicker a={a} />
        <h3 className="text-xl font-semibold leading-snug group-hover:link-underline">{a.title}</h3>
        <p className="mt-2 text-[0.95rem] text-ink-soft">{a.standfirst}</p>
      </Link>
    </article>
  );
}

// Brève sans image (colonne)
export function BriefCard({ a, showDate = false }) {
  return (
    <article className="group border-t border-paper-rule py-4 first:border-t-0 first:pt-0">
      <Link href={href(a)} className="block">
        <Kicker a={a} />
        <h3 className="text-[1.06rem] font-semibold leading-snug group-hover:link-underline">{a.title}</h3>
        {showDate && (
          <p className="mt-1 font-sans text-[0.72rem] uppercase tracking-[0.06em] text-ink-faint">
            {formatDate(a.date)}
          </p>
        )}
      </Link>
    </article>
  );
}
