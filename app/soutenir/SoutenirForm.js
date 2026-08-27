"use client";

import { useState } from "react";

const PRESETS = { once: [5, 10, 20, 50], month: [3, 5, 10, 20] };

export function SoutenirForm() {
  const [mode, setMode] = useState("once");
  const [amount, setAmount] = useState(10);
  const [custom, setCustom] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const value = custom !== "" ? Number(custom) : amount;

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/dons/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, amount: value, email: email || undefined }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Impossible pour le moment.");
      window.location.href = json.checkoutUrl;
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="flex gap-2">
        {[
          ["once", "Don ponctuel"],
          ["month", "Tous les mois"],
        ].map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setAmount(PRESETS[m][1]);
              setCustom("");
            }}
            className={`flex-1 border px-3 py-2 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.06em] ${
              mode === m ? "border-ink bg-ink text-paper" : "border-paper-rule"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PRESETS[mode].map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => {
              setAmount(a);
              setCustom("");
            }}
            className={`border py-3 font-serif text-lg font-semibold ${
              custom === "" && amount === a ? "border-ink bg-paper-warm" : "border-paper-rule"
            }`}
          >
            {a} €{mode === "month" ? <span className="block font-sans text-[0.6rem] font-normal uppercase text-ink-faint">/ mois</span> : null}
          </button>
        ))}
      </div>

      <label className="grid gap-1.5">
        <span className="label">Autre montant</span>
        <input
          type="number"
          min="2"
          max="5000"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          placeholder="Montant libre en euros"
          className="field"
        />
      </label>

      <label className="grid gap-1.5">
        <span className="label">E-mail (pour le reçu, facultatif)</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
      </label>

      {error && <p className="font-sans text-[0.88rem] text-signal-ink">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending" || !(value >= 2)}
        className="btn-accent disabled:opacity-60"
      >
        {status === "sending"
          ? "…"
          : mode === "month"
          ? `Soutenir de ${value || 0} € par mois`
          : `Donner ${value || 0} €`}
      </button>
      <p className="font-sans text-[0.78rem] text-ink-faint">
        Paiement sécurisé par Stripe. Le soutien mensuel est résiliable à tout moment.
      </p>
    </form>
  );
}
