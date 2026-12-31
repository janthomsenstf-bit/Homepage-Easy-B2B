import { prisma } from '@/lib/prisma'
import { berechnePassung, findePassende } from '@/lib/netzwerk'
import type { AnfrageStand, Vorschlag } from './GesuchVorschlaege'

type Gesuch = {
  id: string; userId: string | null; email: string; richtung: string; brancheId: string; art: string; vorbereitung: unknown
  interessenten: { email: string }[]
}

/** Passende und schon angefragte Mitglieder zu einem Gesuch, dazu alle übrigen aktiven. */
export async function ladeVorschlaege(g: Gesuch): Promise<{ vorschlaege: Vorschlag[]; weitere: { id: string; firmenname: string }[] }> {
  const alle = (await prisma.netzwerkmitglied.findMany({
    where: { OR: [{ status: 'aktiv' }, { anfragen: { some: { anfrageId: g.id } } }] },
    include: { branchen: { select: { id: true, name: true } }, anfragen: { where: { anfrageId: g.id }, select: { status: true } } },
    orderBy: { firmenname: 'asc' },
  })).filter(m => m.email !== g.email && !(m.userId && m.userId === g.userId))

  const passende = findePassende(g, alle.filter(m => m.status === 'aktiv')).map(x => x.mitglied)
  const angefragte = alle.filter(m => m.anfragen.length > 0 && !passende.includes(m))
  const gezeigt = [...passende, ...angefragte]
  const interessenten = new Set(g.interessenten.map(i => i.email.toLowerCase()))

  return {
    vorschlaege: gezeigt.map(m => ({
      id: m.id, firmenname: m.firmenname, ansprechpartner: m.ansprechpartner, region: m.region, profil: m.profil,
      passung: berechnePassung(g, m),
      stand: (m.anfragen[0]?.status ?? (interessenten.has(m.email) ? 'interessent' : null)) as AnfrageStand | null,
    })),
    weitere: alle
      .filter(m => !gezeigt.includes(m) && !interessenten.has(m.email))
      .map(m => ({ id: m.id, firmenname: m.firmenname })),
  }
}
