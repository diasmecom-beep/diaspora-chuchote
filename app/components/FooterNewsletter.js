"use client";

import { useState } from "react";

export function FooterNewsletter() {
  const [status, setStatus] = useState("idle");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const email = new FormData(e.currentTarget).get("email");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <h2 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-paper/50">
        Newsletter
      </h2>
      <p className="mt-3 text-[0.9rem] text-paper/70">
        Le brief chaque matin. L'agenda et les annonces repris une fois par mois.
      </p>
      {status === "ok" ? (
        <p className="mt-3 text-[0.88rem] text-paper/80">Merci, à demain matin.</p>
      ) : (
        <form onSubmit={onSubmit} className="mt-3 flex gap-2">
          <input
            type="email"
            name="email"
            required
            placeholder="votre@email.fr"
            aria-label="Adresse e-mail"
            className="min-w-0 flex-1 border border-paper/25 bg-transparent px-3 py-2 font-sans text-[0.85rem] text-paper placeholder:text-paper/40 focus:border-paper/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="shrink-0 bg-signal px-3 py-2 font-sans text-[0.72rem] font-bold uppercase tracking-[0.1em] text-paper hover:bg-signal-ink disabled:opacity-60"
          >
            {status === "sending" ? "…" : "OK"}
          </button>
        </form>
      )}
      {status === "error" && (
        <p className="mt-2 text-[0.8rem] text-signal">Réessayez dans un instant.</p>
      )}
    </div>
  );
}
