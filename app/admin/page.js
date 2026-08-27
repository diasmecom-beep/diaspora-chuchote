"use client";

import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { SLOTS, euro } from "@/app/lib/ads";

const STATUS_LABEL = {
  draft: "Brouillon (paiement en attente)",
  pending_review: "À valider",
  changes_requested: "Correction demandée",
  scheduled: "Programmée",
  live: "En ligne",
  ended: "Terminée",
  published: "Publié",
  rejected: "Refusé",
};

export default function AdminPage() {
  const [campaigns, setCampaigns] = useState(null);
  const [events, setEvents] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const [rc, re] = await Promise.all([
        fetch("/api/admin/campaigns", { cache: "no-store" }),
        fetch("/api/admin/agenda", { cache: "no-store" }),
      ]);
      if (rc.status === 503) {
        setError("Base de données non configurée. Ajoutez DATABASE_URL puis lancez l'initialisation.");
        setCampaigns([]);
        setEvents([]);
        return;
      }
      setCampaigns((await rc.json()).campaigns || []);
      setEvents((await re.json()).events || []);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function actEvent(id, action) {
    let note;
    if (action === "reject") note = prompt("Motif (facultatif) :") || "";
    setBusy(id + action);
    const res = await fetch("/api/admin/agenda", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action, note }),
    });
    const json = await res.json();
    if (json.error) alert(json.error);
    setBusy("");
    load();
  }

  async function initDb() {
    setBusy("init");
    const res = await fetch("/api/admin/init-db", { method: "POST" });
    const json = await res.json();
    alert(json.message || json.error);
    setBusy("");
    load();
  }

  async function act(id, action) {
    let note;
    if (action === "changes" || action === "reject") {
      note = prompt("Message à l'annonceur (facultatif) :") || "";
    }
    setBusy(id + action);
    const res = await fetch("/api/admin/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action, note }),
    });
    const json = await res.json();
    if (json.error) alert(json.error);
    else if (json.invoice) alert("Campagne programmée. Facture " + json.invoice);
    setBusy("");
    load();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-3xl font-semibold">Administration</h1>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/stats" className="border border-paper-rule px-3 py-2 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.08em] hover:bg-paper-warm">
            Statistiques
          </Link>
          <button onClick={initDb} disabled={busy === "init"} className="border border-paper-rule px-3 py-2 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.08em] hover:bg-paper-warm">
            {busy === "init" ? "…" : "Initialiser la base"}
          </button>
          <button onClick={load} className="border border-paper-rule px-3 py-2 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.08em] hover:bg-paper-warm">
            Rafraîchir
          </button>
        </div>
      </div>

      {error && <p className="mt-4 border border-signal/30 bg-signal/5 p-3 font-sans text-[0.88rem] text-signal-ink">{error}</p>}

      <h2 className="mt-8 font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ink-soft">Agenda - événements soumis</h2>
      {events === null && <p className="mt-3 text-ink-soft">Chargement…</p>}
      {events?.length === 0 && !error && <p className="mt-3 text-ink-soft">Aucun événement soumis.</p>}
      <div className="mt-3 space-y-3">
        {events?.map((e) => (
          <article key={e.id} className="border border-paper-rule p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-sans text-[0.7rem] uppercase tracking-[0.1em] text-ink-faint">{e.id} . {new Date(e.created_at).toLocaleString("fr-FR")}</p>
                <h3 className="font-serif text-lg font-semibold">{e.title}</h3>
                <p className="font-sans text-[0.85rem] text-ink-soft">{e.category || "-"} . {e.place} . {e.event_start}{e.event_end ? ` -> ${e.event_end}` : ""}</p>
                <p className="mt-1 text-[0.9rem] text-ink-soft">{e.description}</p>
                <p className="mt-1 font-sans text-[0.82rem] text-ink-faint">{e.organizer_email}{e.link ? ` . ${e.link}` : ""}{e.invoice_number ? ` . Facture ${e.invoice_number}` : ""}</p>
                {e.review_note && <p className="font-sans text-[0.82rem] italic text-ink-faint">Note : {e.review_note}</p>}
              </div>
              <span className="shrink-0 rounded-sm bg-ink px-2 py-1 font-sans text-[0.68rem] uppercase tracking-[0.08em] text-paper">{STATUS_LABEL[e.status] || e.status}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {e.status === "draft" && (
                <button onClick={() => actEvent(e.id, "mark_paid")} className="border border-paper-rule px-3 py-1.5 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.06em]">Marquer payé</button>
              )}
              <button onClick={() => actEvent(e.id, "publish")} className="btn-accent !px-4 !py-1.5 !text-[0.76rem]">Publier</button>
              <button onClick={() => actEvent(e.id, "reject")} className="border border-paper-rule px-3 py-1.5 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.06em] text-signal-ink">Refuser</button>
            </div>
          </article>
        ))}
      </div>

      <h2 className="mt-10 font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ink-soft">Régie publicitaire</h2>
      {campaigns === null && <p className="mt-3 text-ink-soft">Chargement…</p>}
      {campaigns?.length === 0 && !error && <p className="mt-3 text-ink-soft">Aucune campagne pour l'instant.</p>}

      <div className="mt-3 space-y-4">
        {campaigns?.map((c) => (
          <article key={c.id} className="border border-paper-rule p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-sans text-[0.7rem] uppercase tracking-[0.1em] text-ink-faint">
                  {c.id} . {new Date(c.created_at).toLocaleString("fr-FR")}
                </p>
                <h2 className="font-serif text-lg font-semibold">{c.advertiser_company || c.advertiser_name}</h2>
                <p className="font-sans text-[0.85rem] text-ink-soft">
                  {SLOTS[c.slot]?.name || c.slot} . {c.weeks} sem. . du {c.start_date} au {c.end_date}
                </p>
                <p className="font-sans text-[0.85rem] text-ink-soft">
                  {euro(c.price_ht)} HT + TVA {euro(c.price_vat)} = <strong>{euro(c.price_ttc)} TTC</strong>
                  {c.invoice_number && <> . Facture {c.invoice_number}</>}
                </p>
                <p className="font-sans text-[0.85rem] text-ink-soft">
                  Contact : {c.advertiser_email} . Destination : {c.click_url || "-"}
                </p>
                {c.review_note && <p className="mt-1 font-sans text-[0.82rem] italic text-ink-faint">Note : {c.review_note}</p>}
              </div>
              <span className="shrink-0 rounded-sm bg-ink px-2 py-1 font-sans text-[0.68rem] uppercase tracking-[0.08em] text-paper">
                {STATUS_LABEL[c.status] || c.status}
              </span>
            </div>

            {c.creative_url ? (
              <a href={c.creative_url} target="_blank" rel="noopener" className="mt-3 block max-w-xs">
                <img src={c.creative_url} alt="Visuel proposé" className="w-full border border-paper-rule" />
              </a>
            ) : (
              <p className="mt-2 font-sans text-[0.82rem] text-ink-faint">Aucun visuel fourni.</p>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {c.status === "draft" && (
                <button onClick={() => act(c.id, "mark_paid")} className="border border-paper-rule px-3 py-1.5 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.06em]">
                  Marquer payé
                </button>
              )}
              <button onClick={() => act(c.id, "approve")} disabled={busy === c.id + "approve"} className="btn-accent !px-4 !py-1.5 !text-[0.76rem]">
                Valider &amp; facturer
              </button>
              <button onClick={() => act(c.id, "changes")} className="border border-paper-rule px-3 py-1.5 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.06em]">
                Demander une correction
              </button>
              <button onClick={() => act(c.id, "reject")} className="border border-paper-rule px-3 py-1.5 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.06em] text-signal-ink">
                Refuser
              </button>
              {c.invoice_number && (
                <a href={`/facture/${c.id}`} target="_blank" rel="noopener" className="border border-paper-rule px-3 py-1.5 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.06em]">
                  Voir la facture
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
