// Réception des candidatures (JRI, journalistes, photographes, monteurs…).
// Enregistrée en base si configurée ; envoyée par e-mail si RESEND_API_KEY ; sinon journalisée.

export const runtime = "nodejs";

import { hasDB, sql, shortId } from "@/app/lib/db";

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  if (data.site) return Response.json({ ok: true }); // pot de miel

  const nom = String(data.nom || "").trim();
  const email = String(data.email || "").trim();
  const message = String(data.message || "").trim();

  if (!nom || !email || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return Response.json({ error: "Merci de renseigner nom, e-mail valide et message." }, { status: 422 });
  }

  const payload = {
    nom,
    email,
    ville: String(data.ville || "").trim(),
    profil: String(data.profil || "").trim(),
    disponibilite: String(data.disponibilite || "").trim(),
    portfolio: String(data.portfolio || "").trim(),
    message,
    recuLe: new Date().toISOString(),
  };

  if (hasDB()) {
    try {
      await sql()`
        insert into jri_applications (id, name, email, city, speciality, availability, portfolio, message)
        values (${shortId("jri")}, ${nom}, ${email}, ${payload.ville}, ${payload.profil},
                ${payload.disponibilite}, ${payload.portfolio}, ${message})`;
    } catch (e) {
      console.error("[candidature] db:", e.message);
    }
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.REDACTION_EMAIL || "redaction@ladiasporachuchote.com";

  if (key) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Site <contact@ladiasporachuchote.com>",
          to,
          reply_to: email,
          subject: `Candidature - ${nom} (${payload.profil || "profil non précisé"})`,
          text:
            `Nouvelle candidature\n\n` +
            `Nom : ${nom}\nE-mail : ${email}\nVille : ${payload.ville}\n` +
            `Profil : ${payload.profil}\nCollaboration : ${payload.disponibilite}\n` +
            `Portfolio : ${payload.portfolio}\n\n${message}\n`,
        }),
      });
      if (!res.ok) throw new Error("resend");
    } catch {
      console.error("[candidature] envoi e-mail échoué", payload);
      if (!hasDB()) {
        return Response.json({ error: "Le formulaire est momentanément indisponible." }, { status: 502 });
      }
    }
  } else if (!hasDB()) {
    console.log("[candidature] reçue (aucun stockage configuré)", payload);
  }

  return Response.json({ ok: true });
}
