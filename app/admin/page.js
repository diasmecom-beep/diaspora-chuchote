"use client";

import { useEffect, useState, useCallback } from "react";
import { SLOTS, euro } from "@/app/lib/ads";

const STATUS_LABEL = {
  draft: "Brouillon (paiement en attente)",
  pending_review: "À valider",
  changes_requested: "Correction demandée",
  scheduled: "Programmée",
  live: "En ligne",
  ended: "Terminée",
  rejected: "Refusée",
};

export default function AdminPage() {
  const [campaigns, setCampaigns] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await fetch("/api/admin/campaigns", { cache: "no-store" });
      if (res.status === 503) {
        setError("Base de données non configurée. Ajoutez DATABASE_URL puis lancez l'initialisation.");
        setCampaigns([]);
        return;
      }
      const json = await res.json();
      setCampaigns(json.campaigns || []);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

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
        <h1 className="font-serif text-3xl font-semibold">Régie — modération</h1>
        <div className="flex gap-2">
          <button onClick={initDb} disabled={busy === "init"} className="border border-paper-rule px-3 py-2 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.08em] hover:bg-paper-warm">
            {busy === "init" ? "…" : "Initialiser la base"}
          </button>
          <button onClick={load} className="border border-paper-rule px-3 py-2 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.08em] hover:bg-paper-warm">
            Rafraîchir
          </button>
        </div>
      </div>

      {error && <p className="mt-4 border border-signal/30 bg-signal/5 p-3 font-sans text-[0.88rem] text-signal-ink">{error}</p>}

      {campaigns === null && <p className="mt-6 text-ink-soft">Chargement…</p>}
      {campaigns?.length === 0 && !error && <p className="mt-6 text-ink-soft">Aucune campagne pour l'instant.</p>}

      <div className="mt-6 space-y-4">
        {campaigns?.map((c) => (
          <article key={c.id} className="border border-paper-rule p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-sans text-[0.7rem] uppercase tracking-[0.1em] text-ink-faint">
                  {c.id} · {new Date(c.created_at).toLocaleString("fr-FR")}
                </p>
                <h2 className="font-serif text-lg font-semibold">{c.advertiser_company || c.advertiser_name}</h2>
                <p className="font-sans text-[0.85rem] text-ink-soft">
                  {SLOTS[c.slot]?.name || c.slot} · {c.weeks} sem. · du {c.start_date} au {c.end_date}
                </p>
                <p className="font-sans text-[0.85rem] text-ink-soft">
                  {euro(c.price_ht)} HT + TVA {euro(c.price_vat)} = <strong>{euro(c.price_ttc)} TTC</strong>
                  {c.invoice_number && <> · Facture {c.invoice_number}</>}
                </p>
                <p className="font-sans text-[0.85rem] text-ink-soft">
                  Contact : {c.advertiser_email} · Destination : {c.click_url || "—"}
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
