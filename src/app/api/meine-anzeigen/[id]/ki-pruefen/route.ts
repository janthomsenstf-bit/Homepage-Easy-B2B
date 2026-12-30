import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import { aktuellerBenutzer } from '@/lib/session'
import { istBearbeitbar } from '@/lib/anzeigen'
import { bereinigeFragebogen } from '@/lib/kategorien'
import { KI_PRUEFUNGEN_MAX, pruefeEntwurfMitKi } from '@/lib/kiPruefung'

export const maxDuration = 60

const text = (v: unknown) => (typeof v === 'string' ? v : '')

/**
 * POST — prüft den aktuellen Entwurf mit KI und liefert Vorschläge.
 * Speichert nichts am Gesuch außer dem Zähler. Übernehmen muss das Unternehmen selbst.
 */
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await aktuellerBenutzer()
  if (!user) return NextResponse.json({ error: 'Nicht angemeldet' }, { status: 401 })

  const anzeige = await prisma.anfrage.findUnique({
    where: { id: params.id },
    select: { id: true, userId: true, status: true, kiPruefungen: true },
  })
  if (!anzeige || anzeige.userId !== user.id) {
    return NextResponse.json({ error: 'Gesuch nicht gefunden' }, { status: 404 })
  }
  if (!istBearbeitbar(anzeige.status)) {
    return NextResponse.json({ error: 'Dieses Gesuch kann gerade nicht bearbeitet werden.' }, { status: 409 })
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: 'Die KI-Hilfe ist gerade nicht verfügbar. Du kannst dein Gesuch ganz normal einreichen.' },
      { status: 503 }
    )
  }

  // Obergrenze atomar hochzählen, damit parallele Klicks sie nicht umgehen.
  const gezaehlt = await prisma.anfrage.updateMany({
    where: { id: anzeige.id, kiPruefungen: { lt: KI_PRUEFUNGEN_MAX } },
    data: { kiPruefungen: { increment: 1 } },
  })
  if (gezaehlt.count === 0) {
    return NextResponse.json(
      {
        error: `Du hast die KI-Prüfung für dieses Gesuch schon ${KI_PRUEFUNGEN_MAX}-mal genutzt. Reich es einfach ein, wir schauen es uns persönlich an.`,
        verbleibend: 0,
      },
      { status: 429 }
    )
  }
  const verbleibend = KI_PRUEFUNGEN_MAX - (anzeige.kiPruefungen + 1)

  let body: Record<string, unknown> = {}
  try { body = await request.json() } catch { /* leerer Body ist ok */ }

  try {
    const ergebnis = await pruefeEntwurfMitKi({
      art: text(body.art),
      richtung: text(body.richtung),
      ziel: text(body.ziel),
      beschreibung: text(body.beschreibung),
      motivation: text(body.motivation),
      mustHaves: text(body.mustHaves),
      niceToHaves: text(body.niceToHaves),
      reifegrad: text(body.reifegrad),
      fragebogen: bereinigeFragebogen(body.fragebogen),
    })
    return NextResponse.json({ ...ergebnis, verbleibend: Math.max(0, verbleibend) })
  } catch (error) {
    console.error('[KI-Prüfung] Fehler:', error)
    // Fehlgeschlagener Versuch zählt nicht.
    await prisma.anfrage.update({
      where: { id: anzeige.id },
      data: { kiPruefungen: { decrement: 1 } },
    }).catch(() => {})
    return NextResponse.json(
      { error: 'Die KI-Prüfung hat gerade nicht geklappt. Versuch es bitte später noch einmal.' },
      { status: 502 }
    )
  }
}
