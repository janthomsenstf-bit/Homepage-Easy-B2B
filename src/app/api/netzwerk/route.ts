import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { aktuellerBenutzer } from "@/lib/session";
import { bereinigeProfil, profilFehler } from "@/lib/netzwerk";
import { mailNeuesMitglied } from "@/lib/email";

/** PUT /api/netzwerk — eigenes Mitgliedsprofil anlegen oder ändern. */
export async function PUT(request: NextRequest) {
  const user = await aktuellerBenutzer();
  if (!user) return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });

  const eingabe = bereinigeProfil(await request.json().catch(() => null));
  const fehler = profilFehler(eingabe);
  if (fehler) return NextResponse.json({ error: fehler }, { status: 400 });

  try {
    const konto = await prisma.user.findUnique({ where: { id: user.id } });
    if (!konto) return NextResponse.json({ error: "Konto nicht gefunden" }, { status: 401 });

    const branchen = await prisma.branche.findMany({ where: { id: { in: eingabe.branchen } }, select: { id: true } });
    if (branchen.length === 0) {
      return NextResponse.json({ error: "Bitte wähle mindestens eine Branche." }, { status: 400 });
    }

    // Hat der Betreiber das Unternehmen schon eingetragen, wird der Eintrag übernommen.
    // Die E-Mail-Adresse des Kontos ist bestätigt, sonst wäre keine Anmeldung möglich.
    const vorhanden =
      (await prisma.netzwerkmitglied.findUnique({ where: { userId: konto.id } })) ??
      (await prisma.netzwerkmitglied.findUnique({ where: { email: konto.email } }));

    const daten = {
      userId: konto.id,
      firmenname: konto.firmenname,
      ansprechpartner: konto.ansprechpartner,
      email: konto.email,
      telefon: konto.telefon,
      laender: eingabe.laender,
      region: eingabe.region,
      partnerschaften: eingabe.partnerschaften,
      sprachen: eingabe.sprachen,
      profil: eingabe.profil,
    };

    const mitglied = vorhanden
      ? await prisma.netzwerkmitglied.update({ where: { id: vorhanden.id }, data: { ...daten, branchen: { set: branchen } } })
      : await prisma.netzwerkmitglied.create({ data: { ...daten, einwilligungAm: new Date(), branchen: { connect: branchen } } });

    if (!vorhanden) await mailNeuesMitglied(mitglied);
    return NextResponse.json({ status: mitglied.status });
  } catch (error) {
    console.error("[Netzwerk] Speichern:", error);
    return NextResponse.json({ error: "Dein Profil konnte nicht gespeichert werden." }, { status: 500 });
  }
}

/** DELETE /api/netzwerk — Mitgliedschaft beenden und Einwilligung widerrufen. */
export async function DELETE() {
  const user = await aktuellerBenutzer();
  if (!user) return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  try {
    await prisma.netzwerkmitglied.deleteMany({ where: { userId: user.id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[Netzwerk] Beenden:", error);
    return NextResponse.json({ error: "Die Mitgliedschaft konnte nicht beendet werden." }, { status: 500 });
  }
}
