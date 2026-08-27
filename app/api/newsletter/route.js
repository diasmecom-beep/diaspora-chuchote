export const runtime = "nodejs";

export async function POST(request) {
  let email;
  try {
    ({ email } = await request.json());
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return Response.json({ error: "Adresse e-mail non valide." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  if (key && audienceId) {
    try {
      const res = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ email, unsubscribed: false }),
      });
      if (!res.ok && res.status !== 409) throw new Error("resend");
    } catch {
      return Response.json({ error: "Inscription momentanément indisponible." }, { status: 502 });
    }
  } else {
    console.log("[newsletter] inscription (Resend non configuré):", email);
  }

  return Response.json({ ok: true });
}
