"use client";

import { useState } from "react";

export function VisualUpload({ id, initialUrl = "" }) {
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const { upload } = await import("@vercel/blob/client");
      const blob = await upload(`regie/${id}-${file.name}`, file, {
        access: "public",
        handleUploadUrl: "/api/regie/upload",
      });
      setUrl(blob.url);
    } catch {
      setError("Téléversement indisponible. Collez l'URL de votre visuel ci-dessous.");
    } finally {
      setUploading(false);
    }
  }

  async function submit() {
    setError("");
    const res = await fetch("/api/regie/visual", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, creativeUrl: url }),
    });
    const json = await res.json();
    if (json.error) setError(json.error);
    else setDone(true);
  }

  if (done) {
    return (
      <p className="border border-paper-rule bg-paper-warm p-4 font-sans text-[0.9rem]">
        Visuel transmis. La rédaction le valide sous 48 h ouvrées ; vous recevrez votre facture dès la mise en ligne.
      </p>
    );
  }

  return (
    <div className="grid gap-3">
      <input type="file" accept="image/*" onChange={onFile} className="font-sans text-[0.85rem]" />
      {uploading && <p className="font-sans text-[0.82rem] text-ink-soft">Téléversement…</p>}
      <label className="grid gap-1.5">
        <span className="label">ou URL du visuel</span>
        <input className="field" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" />
      </label>
      {url && <img src={url} alt="Aperçu" className="max-w-xs border border-paper-rule" />}
      {error && <p className="font-sans text-[0.85rem] text-signal-ink">{error}</p>}
      <button type="button" onClick={submit} disabled={!url} className="btn-accent disabled:opacity-60">
        Transmettre le visuel
      </button>
    </div>
  );
}
