"use client";

import { useState, useMemo } from "react";
import { SLOTS, SLOT_KEYS, DURATIONS, quote, euro, durationDiscount, addWeeks } from "@/app/lib/ads";

function todayPlus(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function RegieForm() {
  const [slot, setSlot] = useState("leaderboard");
  const [weeks, setWeeks] = useState(4);
  const [startDate, setStartDate] = useState(todayPlus(7));
  const [creativeUrl, setCreativeUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const q = useMemo(() => quote(slot, weeks), [slot, weeks]);
  const endDate = useMemo(
    () => addWeeks(startDate, weeks).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }),
    [startDate, weeks]
  );

  async function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const { upload } = await import("@vercel/blob/client");
      const blob = await upload(`regie/${Date.now()}-${file.name}`, file, {
        access: "public",
        handleUploadUrl: "/api/regie/upload",
      });
      setCreativeUrl(blob.url);
    } catch (err) {
      setError(
        "Téléversement indisponible (stockage non configuré). Collez plutôt l'URL de votre visuel ci-dessous."
      );
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const payload = { ...data, slot, weeks, startDate, creativeUrl };
    try {
      const res = await fetch("/api/regie/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Envoi impossible.");
      if (json.checkoutUrl) {
        window.location.href = json.checkoutUrl;
        return;
      }
      setResult(json);
      setStatus("ok");
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  }

  if (status === "ok" && result) {
    return (
      <div className="border border-paper-rule bg-paper-warm p-6">
        <h3 className="font-serif text-xl font-semibold">Demande enregistrée</h3>
        <p className="mt-2 text-ink-soft">
          Référence <strong>{result.id}</strong>.{" "}
          {result.pendingSetup
            ? "Le paiement en ligne sera activé prochainement ; la régie vous recontacte pour finaliser (devis, visuel, facture)."
            : "Vous allez recevoir un e-mail de confirmation."}
        </p>
        <p className="mt-3 font-sans text-[0.85rem] text-ink-faint">
          Prochaine étape : validation de votre visuel par la rédaction, puis mise en ligne et facture automatique.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      {/* 1. Emplacement */}
      <fieldset className="grid gap-3">
        <legend className="label mb-1">1 . Emplacement</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {SLOT_KEYS.map((k) => (
            <label
              key={k}
              className={`cursor-pointer border p-3 ${slot === k ? "border-ink bg-paper-warm" : "border-paper-rule"}`}
            >
              <span className="flex items-center gap-2">
                <input type="radio" name="slotRadio" checked={slot === k} onChange={() => setSlot(k)} />
                <span className="font-sans text-[0.9rem] font-semibold">{SLOTS[k].name}</span>
              </span>
              <span className="mt-1 block font-sans text-[0.78rem] text-ink-soft">{SLOTS[k].desc}</span>
              <span className="mt-1 block font-sans text-[0.75rem] text-ink-faint">
                {SLOTS[k].dims} . {euro(SLOTS[k].pricePerWeek)} / semaine
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* 2. Période & durée */}
      <fieldset className="grid gap-3">
        <legend className="label mb-1">2 . Période et durée</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5">
            <span className="label">Début de diffusion</span>
            <input
              type="date"
              className="field"
              value={startDate}
              min={todayPlus(2)}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </label>
          <label className="grid gap-1.5">
            <span className="label">Durée</span>
            <select className="field" value={weeks} onChange={(e) => setWeeks(Number(e.target.value))}>
              {DURATIONS.map((w) => (
                <option key={w} value={w}>
                  {w} semaine{w > 1 ? "s" : ""}
                  {durationDiscount(w) > 0 ? ` - remise ${Math.round(durationDiscount(w) * 100)} %` : ""}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="font-sans text-[0.8rem] text-ink-soft">Fin de diffusion estimée : {endDate}.</p>
      </fieldset>

      {/* 3. Devis */}
      <div className="border border-paper-rule bg-paper-warm p-4 font-sans text-[0.9rem]">
        <p className="label mb-2">Devis</p>
        <div className="flex justify-between"><span className="text-ink-soft">{euro(q.pricePerWeek)} × {q.weeks} semaines</span><span className="tabular-nums">{euro(q.gross)}</span></div>
        {q.discountRate > 0 && (
          <div className="flex justify-between text-ink-soft"><span>Remise durée ({Math.round(q.discountRate * 100)} %)</span><span className="tabular-nums">- {euro(q.discountAmount)}</span></div>
        )}
        <div className="mt-1 flex justify-between border-t border-paper-rule pt-1"><span className="text-ink-soft">Total HT</span><span className="tabular-nums">{euro(q.ht)}</span></div>
        <div className="flex justify-between text-ink-soft"><span>TVA 20 %</span><span className="tabular-nums">{euro(q.vat)}</span></div>
        <div className="mt-1 flex justify-between border-t-2 border-ink pt-1 text-base font-semibold"><span>Total TTC</span><span className="tabular-nums">{euro(q.ttc)}</span></div>
      </div>

      {/* 4. Annonceur */}
      <fieldset className="grid gap-4">
        <legend className="label mb-1">3 . Vos coordonnées</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5"><span className="label">Société *</span><input name="company" required className="field" /></label>
          <label className="grid gap-1.5"><span className="label">Contact *</span><input name="contact" required className="field" /></label>
          <label className="grid gap-1.5"><span className="label">E-mail *</span><input type="email" name="email" required className="field" /></label>
          <label className="grid gap-1.5"><span className="label">SIREN</span><input name="siren" className="field" /></label>
          <label className="grid gap-1.5 sm:col-span-2"><span className="label">Adresse de facturation</span><input name="billing" className="field" /></label>
          <label className="grid gap-1.5"><span className="label">N° TVA intracommunautaire</span><input name="vatNumber" className="field" /></label>
          <label className="grid gap-1.5"><span className="label">URL de destination du clic</span><input name="clickUrl" placeholder="https://…" className="field" /></label>
        </div>
      </fieldset>

      {/* 5. Visuel */}
      <fieldset className="grid gap-3">
        <legend className="label mb-1">4 . Visuel (facultatif à ce stade)</legend>
        <p className="font-sans text-[0.82rem] text-ink-soft">
          Format attendu : {SLOTS[slot].dims}. Le visuel sera validé par la rédaction avant toute mise en ligne.
        </p>
        <a
          href={`/gabarits/${slot}.svg`}
          download={`gabarit-${slot}.svg`}
          className="inline-flex w-fit items-center gap-1.5 border border-paper-rule px-3 py-1.5 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.06em] hover:bg-paper-warm"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
          </svg>
          Télécharger le gabarit ({SLOTS[slot].name})
        </a>
        <input type="file" accept="image/*" onChange={onFile} className="font-sans text-[0.85rem]" />
        {uploading && <p className="font-sans text-[0.82rem] text-ink-soft">Téléversement…</p>}
        <label className="grid gap-1.5">
          <span className="label">ou URL du visuel</span>
          <input className="field" value={creativeUrl} onChange={(e) => setCreativeUrl(e.target.value)} placeholder="https://…" />
        </label>
        {creativeUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={creativeUrl} alt="Aperçu du visuel" className="max-w-xs border border-paper-rule" />
        )}
      </fieldset>

      <input type="text" name="site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {error && <p className="font-sans text-[0.88rem] text-signal-ink">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "sending"} className="btn-accent disabled:opacity-60">
          {status === "sending" ? "…" : "Réserver et payer"}
        </button>
        <span className="font-sans text-[0.8rem] text-ink-faint">
          Paiement sécurisé Stripe . facture automatique après validation du visuel
        </span>
      </div>
    </form>
  );
}
