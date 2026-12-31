import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { ZUGANG_COOKIE, zugangsWert } from "@/lib/zugang";

// Seiten, die auch ohne Passwort erreichbar bleiben (Pflichtangaben und Links aus E-Mails).
const OFFEN = ["/bald", "/impressum", "/datenschutz", "/konto-bestaetigen", "/passwort-neu", "/netzwerk-anfrage"];

export async function middleware(request: NextRequest) {
  const pfad = request.nextUrl.pathname;

  // ── Passwortschutz, solange die Seite in Bearbeitung ist ──
  const seitenPasswort = process.env.SEITEN_PASSWORT;
  if (seitenPasswort && !OFFEN.some((p) => pfad === p || pfad.startsWith(p + "/"))) {
    const cookie = request.cookies.get(ZUGANG_COOKIE)?.value;
    if (cookie !== (await zugangsWert(seitenPasswort))) {
      const antwort = NextResponse.rewrite(new URL("/bald", request.url));
      antwort.headers.set("X-Robots-Tag", "noindex, nofollow");
      return antwort;
    }
  }

  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  // ── Operator-Bereich ──
  if (pfad.startsWith("/dashboard")) {
    if (!token) {
      const url = new URL("/login", request.url);
      url.searchParams.set("weiter", pfad);
      return NextResponse.redirect(url);
    }
    if (token.rolle !== "operator") {
      // Unternehmen landen in ihrem eigenen Bereich, nicht im Operator-Dashboard.
      return NextResponse.redirect(new URL("/mein-bereich", request.url));
    }
  }

  // ── Unternehmensbereich ──
  if (pfad.startsWith("/mein-bereich")) {
    if (!token) {
      const url = new URL("/login", request.url);
      url.searchParams.set("weiter", pfad);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  // Alle Seiten außer API, Next-Dateien und statischen Dateien (Bilder, Icons …).
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
