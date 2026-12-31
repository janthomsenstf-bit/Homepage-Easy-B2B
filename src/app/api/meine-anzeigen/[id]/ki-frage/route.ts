import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import { aktuellerBenutzer } from '@/lib/session'
import { istBearbeitbar } from '@/lib/anzeigen'
import { bereinigeFragebogen, findeFrageAnSuchende } from '@/lib/kategorien'
import { KI_FRAGEN_MAX, pruefeAntwortMitKi } from '@/lib/kiPruefung'

export const maxDuration = 60

const text = (v: unknown) => (typeof v === 'string' ? v : '')

/**
 * POST — prüft eine einzelne Antwort mit KI oder hilft bei einer leeren mit einem Anfang. Speichert am Gesuch nur den Zähler,
 * übernehmen muss das Unternehmen selbst.
 */
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await aktuellerBenutzer()
  if (!user) return NextResponse.json({ error: 'Du bist abgemeldet. Bitte melde dich neu an.' }, { status: 401 })

  const anzeige = await prisma.anfrage.findUnique({
    where: { id: params.id },
    select: { id: true, userId: true, status: true },
  })
  if (!anzeige || anzeige.userId !== user.id) {
    return NextResponse.json({ error: 'Gesuch nicht gefunden' }, { status: 404 })
  }
  if (!istBearbeitbar(anzeige.status)) {
    return NextResponse.json({ error: 'Dieses Gesuch kann gerade nicht bearbeitet werden.' }, { status: 409 })
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const frage = text(body?.frage)
  const antwort = text(body?.antwort).trim().slice(0, 3000)
  if (!body || !findeFrageAnSuchende(frage)) {
    return NextResponse.json({ error: 'Diese Frage kennen wir nicht. Bitte lade die Seite neu.' }, { status: 400 })
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: 'Die KI-Hilfe ist gerade nicht verfügbar. Du kannst ganz normal weiterschreiben.' },
      { status: 503 }
    )
  }

  // Obergrenze atomar hochzählen, damit parallele Klicks sie nicht umgehen.
  const gezaehlt = await prisma.anfrage.updateMany({
    where: { id: anzeige.id, kiFragen: { lt: KI_FRAGEN_MAX } },
    data: { kiFragen: { increment: 1 } },
  })
  if (gezaehlt.count === 0) {
    return NextResponse.json(
      { error: 'Die KI-Prüfungen für dieses Gesuch sind aufgebraucht. Reich es einfach ein, wir schauen es uns persönlich an.' },
      { status: 429 }
    )
  }

  try {
    return NextResponse.json(await pruefeAntwortMitKi(frage, antwort, {
      art: text(body.art),
      richtung: text(body.richtung),
      ziel: text(body.ziel),
      beschreibung: text(body.beschreibung),
      motivation: text(body.motivation),
      mustHaves: text(body.mustHaves),
      niceToHaves: text(body.niceToHaves),
      reifegrad: text(body.reifegrad),
      fragebogen: bereinigeFragebogen(body.fragebogen),
    }))
  } catch (error) {
    console.error('[KI-Prüfung Frage] Fehler:', error)
    // Fehlgeschlagener Versuch zählt nicht.
    await prisma.anfrage.update({
      where: { id: anzeige.id },
      data: { kiFragen: { decrement: 1 } },
    }).catch(() => {})
    return NextResponse.json(
      { error: 'Die KI-Prüfung hat gerade nicht geklappt. Versuch es bitte gleich noch einmal.' },
      { status: 502 }
    )
  }
}
