"use client";

import { useState } from "react";

const PROFILS = [
  "JRI — journaliste reporter d'images",
  "Reporter / rédacteur",
  "Grand reporter / enquête",
  "Journaliste radio / podcast · preneur de son",
  "Photographe",
  "Monteur · monteuse",
  "Éditeur / secrétaire de rédaction",
  "Dessin de presse / infographie",
];

const DISPOS = [
  "Pige ponctuelle",
  "Collaboration régulière",
  "Temps plein",
  "Stage encadré (école de journalisme)",
];

export function RejoindreForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/candidature", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Envoi impossible pour le moment.");
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  if (status === "ok") {
    return (
      <div className="border border-paper-rule bg-paper-warm p-6">
        <h3 className="font-serif text-xl font-semibold">Candidature bien reçue.</h3>
        <p className="mt-2 text-ink-soft">
          Merci. La rédaction lit chaque proposition et revient vers vous sous une dizaine de jours.
          En cas d'actualité urgente, écrivez directement à{" "}
          <a href="mailto:redaction@diaspora-chuchote.fr" className="link-underline">redaction@diaspora-chuchote.fr</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="label">Nom et prénom</span>
          <input name="nom" required className="field" />
        </label>
        <label className="grid gap-1.5">
          <span className="label">Adresse e-mail</span>
          <input type="email" name="email" required className="field" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="label">Où êtes-vous basé·e&nbsp;?</span>
          <input name="ville" placeholder="Ville, pays" className="field" />
        </label>
        <label className="grid gap-1.5">
          <span className="label">Profil</span>
          <select name="profil" className="field">
            {PROFILS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="label">Type de collaboration</span>
          <select name="disponibilite" className="field">
            {DISPOS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className="label">Portfolio / showreel / lien</span>
          <input name="portfolio" placeholder="Site, Vimeo, LinkedIn, PDF…" className="field" />
        </label>
      </div>

      <label className="grid gap-1.5">
        <span className="label">Ce que vous aimeriez couvrir, et une idée de sujet</span>
        <textarea name="message" rows={5} required className="field" />
      </label>

      <input type="text" name="site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn-accent disabled:opacity-60">
          {status === "sending" ? "Envoi…" : "Envoyer ma candidature"}
        </button>
        {status === "error" && (
          <p className="font-sans text-[0.85rem] text-signal-ink">
            {error} Vous pouvez aussi écrire à{" "}
            <a href="mailto:redaction@diaspora-chuchote.fr" className="link-underline">redaction@diaspora-chuchote.fr</a>.
          </p>
        )}
      </div>
    </form>
  );
}
