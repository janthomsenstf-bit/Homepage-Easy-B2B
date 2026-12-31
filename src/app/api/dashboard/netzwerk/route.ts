import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { istOperator } from "@/lib/session";
import { istEmail } from "@/lib/tokens";
import { bereinigeProfil, profilFehler } from "@/lib/netzwerk";

const text = (wert: unknown) => (typeof wert === "string" ? wert.trim().slice(0, 200) : "");

/** POST /api/dashboard/netzwerk — Betreiber trägt ein Mitglied selbst ein. */
export async function POST(request: NextRequest) {
  if (!(await istOperator())) return NextResponse.json({ error: "Kein Zugriff" }, { status: 403 });

  const body = await request.json().catch(() => ({}));
  const firmenname = text(body?.firmenname);
  const ansprechpartner = text(body?.ansprechpartner);
  const email = text(body?.email).toLowerCase();
  if (!firmenname || !ansprechpartner || !istEmail(email)) {
    return NextResponse.json({ error: "Bitte gib Firma, Ansprechpartner und eine gültige E-Mail-Adresse an." }, { status: 400 });
  }
  const eingabe = bereinigeProfil(body?.profil);
  const fehler = profilFehler(eingabe);
  if (fehler) return NextResponse.json({ error: fehler }, { status: 400 });

  try {
    if (await prisma.netzwerkmitglied.findUnique({ where: { email } })) {
      return NextResponse.json({ error: "Diese E-Mail-Adresse ist schon eingetragen." }, { status: 409 });
    }
    const { einwilligung: _einwilligung, branchen, ...profil } = eingabe;
    await prisma.netzwerkmitglied.create({
      data: {
        ...profil,
        firmenname, ansprechpartner, email,
        telefon: text(body?.telefon) || null,
        branchen: { connect: branchen.map((id) => ({ id })) },
        status: "aktiv",
        vomBetreiber: true,
        einwilligungAm: new Date(),
      },
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("[Dashboard Netzwerk] Anlegen:", error);
    return NextResponse.json({ error: "Das Mitglied konnte nicht angelegt werden." }, { status: 500 });
  }
}
