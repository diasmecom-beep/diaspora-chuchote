"use client";

import { useState } from "react";

const CATS = ["Concert", "Exposition", "Conférence / débat", "Rencontre / atelier", "Festival", "Projection", "Autre"];

function todayPlus(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function AgendaForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/agenda/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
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
            ? "Le paiement en ligne sera activé prochainement ; la rédaction vous recontacte."
            : "Votre événement sera publié après validation par la rédaction."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <label className="grid gap-1.5">
        <span className="label">Titre de l'événement *</span>
        <input name="title" required maxLength={160} className="field" />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="label">Catégorie</span>
          <select name="category" className="field">
            {CATS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className="label">Lieu (ville, salle) *</span>
          <input name="place" required className="field" />
        </label>
        <label className="grid gap-1.5">
          <span className="label">Date de début *</span>
          <input type="date" name="eventStart" required min={todayPlus(2)} defaultValue={todayPlus(14)} className="field" />
        </label>
        <label className="grid gap-1.5">
          <span className="label">Date de fin (si plusieurs jours)</span>
          <input type="date" name="eventEnd" className="field" />
        </label>
      </div>

      <label className="grid gap-1.5">
        <span className="label">Description * (900 caractères max)</span>
        <textarea name="description" required rows={5} maxLength={900} className="field" />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="label">Lien (billetterie, infos)</span>
          <input name="link" placeholder="https://…" className="field" />
        </label>
        <label className="grid gap-1.5">
          <span className="label">Votre e-mail *</span>
          <input type="email" name="email" required className="field" />
        </label>
      </div>

      <input type="text" name="site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {error && <p className="font-sans text-[0.88rem] text-signal-ink">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "sending"} className="btn-accent disabled:opacity-60">
          {status === "sending" ? "…" : "Payer 25 € et soumettre"}
        </button>
        <span className="font-sans text-[0.8rem] text-ink-faint">
          Paiement Stripe . publication après validation . repris dans la newsletter du mois
        </span>
      </div>
    </form>
  );
}
