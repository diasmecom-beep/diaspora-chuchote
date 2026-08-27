"use client";

import { useState } from "react";

export function NewsletterCTA() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const email = new FormData(e.currentTarget).get("email");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Inscription impossible.");
      setStatus("ok");
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  }

  return (
    <section id="newsletter" className="scroll-mt-24 bg-paper-warm">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <span className="eyebrow eyebrow-accent">Newsletter</span>
            <h2 className="mt-2 font-serif text-[clamp(1.6rem,3.4vw,2.3rem)] font-semibold leading-tight">
              Le brief de la diaspora, chaque matin
            </h2>
            <p className="mt-3 max-w-xl text-ink-soft">
              L'essentiel de la veille sur les diasporas africaines et afrodescendantes — société,
              économie, emploi, culture, controverses — en cinq minutes de lecture.
            </p>
          </div>
          <div>
            {status === "ok" ? (
              <p className="border border-paper-rule bg-paper p-4 font-sans text-[0.9rem]">
                Merci. Un e-mail de confirmation vous a été envoyé.
              </p>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="votre@email.fr"
                  className="field flex-1"
                  aria-label="Adresse e-mail"
                />
                <button type="submit" disabled={status === "sending"} className="btn-accent disabled:opacity-60">
                  {status === "sending" ? "…" : "S'abonner"}
                </button>
              </form>
            )}
            {error && <p className="mt-2 font-sans text-[0.85rem] text-signal-ink">{error}</p>}
            <p className="mt-2 font-sans text-[0.75rem] text-ink-faint">
              Désinscription en un clic. Aucune revente de données.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
