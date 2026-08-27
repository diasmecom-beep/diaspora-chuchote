// Accès base de données (Neon / Postgres). Sûr même sans base configurée :
// hasDB() renvoie false et les lectures renvoient des valeurs neutres.

import { neon } from "@neondatabase/serverless";

const CONN =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  "";

export function hasDB() {
  return !!CONN;
}

let _sql = null;
export function sql() {
  if (!CONN) throw new Error("Aucune base de données configurée (DATABASE_URL).");
  if (!_sql) _sql = neon(CONN);
  return _sql;
}

export async function initSchema() {
  const s = sql();
  await s`
    create table if not exists ad_campaigns (
      id text primary key,
      created_at timestamptz not null default now(),
      status text not null default 'draft',
      advertiser_name text,
      advertiser_company text,
      advertiser_email text,
      billing_address text,
      siren text,
      vat_number text,
      slot text not null,
      weeks int not null,
      start_date date not null,
      end_date date not null,
      price_ht int not null,
      price_vat int not null,
      price_ttc int not null,
      currency text not null default 'eur',
      click_url text,
      creative_url text,
      stripe_session_id text,
      stripe_payment_intent text,
      invoice_number text,
      invoice_issued_at timestamptz,
      review_note text
    )`;
  await s`
    create table if not exists jri_applications (
      id text primary key,
      created_at timestamptz not null default now(),
      name text, email text, city text, speciality text,
      availability text, portfolio text, message text,
      status text not null default 'new'
    )`;
  await s`
    create table if not exists counters (
      key text primary key,
      value int not null default 0
    )`;
  await s`
    create table if not exists agenda_submissions (
      id text primary key,
      created_at timestamptz not null default now(),
      status text not null default 'draft',
      title text not null,
      category text,
      event_start date not null,
      event_end date,
      place text,
      description text,
      link text,
      organizer_email text,
      price_ttc int not null default 25,
      stripe_session_id text,
      stripe_payment_intent text,
      invoice_number text,
      review_note text
    )`;
  await s`
    create table if not exists pageviews (
      id bigserial primary key,
      ts timestamptz not null default now(),
      path text not null,
      kind text,
      slug text,
      ref_host text,
      country text,
      device text
    )`;
  await s`create index if not exists pageviews_ts_idx on pageviews (ts)`;
  await s`create index if not exists pageviews_path_idx on pageviews (path)`;
}

export async function nextInvoiceNumber() {
  const year = new Date().getFullYear();
  const rows = await sql()`
    insert into counters (key, value) values (${"invoice-" + year}, 1)
    on conflict (key) do update set value = counters.value + 1
    returning value`;
  return `DC-${year}-${String(rows[0].value).padStart(4, "0")}`;
}

export async function getActiveAds(slot) {
  if (!hasDB()) return [];
  try {
    return await sql()`
      select id, slot, click_url, creative_url, advertiser_company, advertiser_name
      from ad_campaigns
      where slot = ${slot}
        and status in ('scheduled', 'live')
        and start_date <= now() and end_date >= now()
      order by created_at desc limit 6`;
  } catch (e) {
    console.error("getActiveAds:", e.message);
    return [];
  }
}

export async function getCampaign(id) {
  if (!hasDB()) return null;
  const rows = await sql()`select * from ad_campaigns where id = ${id} limit 1`;
  return rows[0] || null;
}

export async function getAgendaSubmission(id) {
  if (!hasDB()) return null;
  const rows = await sql()`select * from agenda_submissions where id = ${id} limit 1`;
  return rows[0] || null;
}

// Événements publiés par le public, validés, encore à venir.
export async function publishedAgenda() {
  if (!hasDB()) return [];
  try {
    return await sql()`
      select * from agenda_submissions
      where status = 'published' and (event_end >= now() or event_start >= now())
      order by event_start asc limit 50`;
  } catch (e) {
    console.error("publishedAgenda:", e.message);
    return [];
  }
}

export function shortId(prefix = "c") {
  return prefix + "_" + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
}
