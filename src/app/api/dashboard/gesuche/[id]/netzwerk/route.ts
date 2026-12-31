import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { istOperator } from "@/lib/session";
import { basisUrl, erzeugeToken } from "@/lib/tokens";
import { OEFFENTLICHE_STATUS } from "@/lib/anzeigen";
import { mailNetzwerkanfrage } from "@/lib/email";

/** POST /api/dashboard/gesuche/:id/netzwerk — schickt einem Mitglied das anonyme Gesuch. */
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  if (!(await istOperator())) return NextResponse.json({ error: "Kein Zugriff" }, { status: 403 });
  const body = await request.json().catch(() => ({}));
  const mitgliedId = typeof body?.mitgliedId === "string" ? body.mitgliedId : "";

  try {
    const [anfrage, mitglied] = await Promise.all([
      prisma.anfrage.findUnique({ where: { id: params.id } }),
      prisma.netzwerkmitglied.findUnique({ where: { id: mitgliedId } }),
    ]);
    if (!anfrage || !mitglied) return NextResponse.json({ error: "Gesuch oder Mitglied nicht gefunden" }, { status: 404 });
    if (!OEFFENTLICHE_STATUS.includes(anfrage.status) || anfrage.gueltigBis < new Date()) {
      return NextResponse.json({ error: "Gib das Gesuch zuerst frei, dann kannst du Mitglieder anfragen." }, { status: 409 });
    }
    if (mitglied.status !== "aktiv") {
      return NextResponse.json({ error: "Dieses Mitglied ist nicht aktiv." }, { status: 409 });
    }
    if (mitglied.email === anfrage.email || (mitglied.userId && mitglied.userId === anfrage.userId)) {
      return NextResponse.json({ error: "Das Gesuch stammt von diesem Mitglied." }, { status: 409 });
    }
    const schonDa = await prisma.netzwerkanfrage.findUnique({
      where: { anfrageId_mitgliedId: { anfrageId: anfrage.id, mitgliedId: mitglied.id } },
    });
    if (schonDa) return NextResponse.json({ error: "Dieses Mitglied ist schon angefragt." }, { status: 409 });

    const token = erzeugeToken();
    const eintrag = await prisma.netzwerkanfrage.create({
      data: { anfrageId: anfrage.id, mitgliedId: mitglied.id, token },
    });
    const mail = await mailNetzwerkanfrage({
      email: mitglied.email,
      ansprechpartner: mitglied.ansprechpartner,
      anzeigenId: anfrage.anzeigenId,
      ziel: anfrage.ziel,
      beschreibung: anfrage.beschreibung,
      antwortLink: `${basisUrl()}/netzwerk-anfrage/${token}`,
    });
    if (!mail.success) {
      // Ohne E-Mail weiß das Mitglied nichts davon. Eintrag zurücknehmen, damit ein neuer Versuch möglich ist.
      await prisma.netzwerkanfrage.delete({ where: { id: eintrag.id } });
      return NextResponse.json({ error: "Die E-Mail konnte nicht verschickt werden. Bitte versuch es noch einmal." }, { status: 502 });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("[Dashboard Netzwerk] Anfragen:", error);
    return NextResponse.json({ error: "Das Mitglied konnte nicht angefragt werden." }, { status: 500 });
  }
}
