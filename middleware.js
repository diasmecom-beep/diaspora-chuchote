import { NextResponse } from "next/server";

// Protège /admin et /api/admin par authentification HTTP Basic.
// Identifiants via variables d'environnement ADMIN_USER / ADMIN_PASS.

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};

export function middleware(request) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASS;

  if (!user || !pass) {
    return new NextResponse(
      "Espace d'administration non configuré (ADMIN_USER / ADMIN_PASS).",
      { status: 503 }
    );
  }

  const header = request.headers.get("authorization") || "";
  const [scheme, encoded] = header.split(" ");
  if (scheme === "Basic" && encoded) {
    try {
      const [u, p] = atob(encoded).split(":");
      if (u === user && p === pass) return NextResponse.next();
    } catch {
      /* ignore */
    }
  }

  return new NextResponse("Authentification requise", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Diaspora Chuchote - Admin", charset="UTF-8"' },
  });
}
