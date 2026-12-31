import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { OEFFENTLICHE_STATUS } from "@/lib/anzeigen";
import { mailInteresseBestaetigung, mailNeuesInteresse } from "@/lib/email";

/** POST /api/netzwerk/antwort — Antwort eines Mitglieds über den Link aus der E-Mail. */
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const token = typeof body?.token === "string" ? body.token : "";
  const antwort = body?.antwort;
  const nachricht = typeof body?.nachricht === "string" ? body.nachricht.trim().slice(0, 5000) : "";
  if (!token || (antwort !== "ja" && antwort !== "nein")) {
    return NextResponse.json({ error: "Ungültige Antwort" }, { status: 400 });
  }
  if (antwort === "ja" && !nachricht) {
    return NextResponse.json({ error: "Bitte schreib kurz, warum ihr zusammenpasst." }, { status: 400 });
  }

  try {
    const eintrag = await prisma.netzwerkanfrage.findUnique({
      where: { token },
      include: { anfrage: true, mitglied: true },
    });
    if (!eintrag) return NextResponse.json({ error: "Dieser Link ist nicht mehr gültig." }, { status: 404 });
    const { anfrage, mitglied } = eintrag;

    if (antwort === "ja" && (!OEFFENTLICHE_STATUS.includes(anfrage.status) || anfrage.gueltigBis < new Date())) {
      return NextResponse.json({ error: "Dieses Gesuch ist inzwischen abgeschlossen." }, { status: 410 });
    }

    // Nur die erste Antwort zählt, auch bei doppeltem Klick.
    const gezaehlt = await prisma.$transaction(async (tx) => {
      const { count } = await tx.netzwerkanfrage.updateMany({
        where: { id: eintrag.id, status: "angefragt" },
        data: { status: antwort === "ja" ? "zugesagt" : "abgesagt", beantwortetAm: new Date() },
      });
      if (count === 1 && antwort === "ja") {
        await tx.interessent.create({
          data: {
            anfrageId: anfrage.id,
            userId: mitglied.userId,
            firmenname: mitglied.firmenname,
            ansprechpartner: mitglied.ansprechpartner,
            email: mitglied.email,
            telefon: mitglied.telefon,
            nachricht,
            notiz: "Kam als Netzwerkmitglied auf Vorschlag",
            status: "neu",
          },
        });
      }
      return count;
    });
    if (gezaehlt === 0) return NextResponse.json({ error: "Du hast schon geantwortet." }, { status: 409 });

    if (antwort === "ja") {
      await Promise.all([
        mailNeuesInteresse({
          interessentFirma: mitglied.firmenname,
          interessentName: mitglied.ansprechpartner,
          interessentEmail: mitglied.email,
          interessentTelefon: mitglied.telefon,
          nachricht,
          anfrageId: anfrage.id,
          anfrageFirma: anfrage.firmenname,
          anfrageAnzeigenId: anfrage.anzeigenId,
          anfrageZiel: anfrage.ziel,
        }),
        mailInteresseBestaetigung({
          interessentName: mitglied.ansprechpartner,
          interessentEmail: mitglied.email,
          anfrageAnzeigenId: anfrage.anzeigenId,
        }),
      ]).catch((e) => console.error("[Netzwerk] Mail-Fehler:", e));
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[Netzwerk] Antwort:", error);
    return NextResponse.json({ error: "Deine Antwort konnte nicht gespeichert werden." }, { status: 500 });
  }
}
