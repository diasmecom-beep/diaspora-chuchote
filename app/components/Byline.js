import { formatDate } from "@/app/lib/content";

export function Byline({ author, role, date, reading, city, className = "" }) {
  const bits = [];
  if (city) bits.push(city);
  if (reading) bits.push(`${reading} min`);
  return (
    <p className={`font-sans text-[0.78rem] uppercase tracking-[0.06em] text-ink-soft ${className}`}>
      {role && <span style={{ color: "var(--accent-ink)" }}>{role}</span>}
      {role && " . "}
      {author && <span>Par {author}</span>}
      {(author || role) && (date || bits.length) && " . "}
      {date && <span>{formatDate(date)}</span>}
      {bits.length > 0 && <span> . {bits.join(" . ")}</span>}
    </p>
  );
}
