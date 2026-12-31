import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { findeKategorie } from '@/lib/kategorien'
import { OEFFENTLICHE_STATUS, STATUS_LABEL } from '@/lib/anzeigen'
import { LAENDER, SPRACHEN, findePassende } from '@/lib/netzwerk'
import MitgliederVerwaltung from '@/components/netzwerk/MitgliederVerwaltung'
import styles from '@/components/netzwerk/Netzwerk.module.css'

export const dynamic = 'force-dynamic'

export default async function DashboardNetzwerkPage() {
  const [mitglieder, branchen, gesuche] = await Promise.all([
    prisma.netzwerkmitglied.findMany({ include: { branchen: { select: { id: true, name: true } } }, orderBy: { createdAt: 'desc' } }),
    prisma.branche.findMany({ orderBy: { name: 'asc' }, select: { id: true, name: true } }),
    prisma.anfrage.findMany({
      where: { status: { in: ['eingereicht', 'eingehend', ...OEFFENTLICHE_STATUS] }, gueltigBis: { gte: new Date() } },
      include: { netzwerkanfragen: { select: { mitgliedId: true } }, interessenten: { select: { email: true } } },
      orderBy: { createdAt: 'desc' },
    }),
  ])

  const aktive = mitglieder.filter(m => m.status === 'aktiv')
  const offen = gesuche
    .map(g => ({
      g,
      anzahl: findePassende(g, aktive).filter(({ mitglied: m }) =>
        m.email !== g.email && !(m.userId && m.userId === g.userId)
        && !g.netzwerkanfragen.some(n => n.mitgliedId === m.id)
        && !g.interessenten.some(i => i.email.toLowerCase() === m.email)).length,
    }))
    .filter(x => x.anzahl > 0)

  // Wer auf Freigabe wartet, steht oben.
  const sortiert = [...mitglieder].sort((a, b) => Number(b.status === 'angemeldet') - Number(a.status === 'angemeldet'))

  return (
    <div style={{ maxWidth: 900 }}>
      <h1 className={styles.titel}>Netzwerkmitglieder</h1>
      <p className={styles.einleitung}>Feste Kontakte, die du zu passenden Gesuchen vorschlagen kannst.</p>

      <section className={styles.box}>
        <h2>Gesuche mit neuen Vorschlägen ({offen.length})</h2>
        {offen.length === 0 && <p className={styles.hinweis}>Gerade gibt es keine neuen Vorschläge.</p>}
        <ul className={styles.liste}>
          {offen.map(({ g, anzahl }) => (
            <li key={g.id} className={`${styles.eintrag} ${styles.kopfzeile}`}>
              <div style={{ flex: '1 1 260px' }}>
                <h3>{g.ziel || g.anzeigenId}</h3>
                <p className={styles.leise}>{g.firmenname} · {STATUS_LABEL[g.status] ?? g.status}</p>
              </div>
              <Link href={`/dashboard/anfragen/${g.id}#netzwerk`} className={styles.zweit} style={{ textDecoration: 'none' }}>
                {anzahl === 1 ? '1 Vorschlag ansehen' : `${anzahl} Vorschläge ansehen`}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <MitgliederVerwaltung
        branchen={branchen}
        mitglieder={sortiert.map(m => ({
          id: m.id, firmenname: m.firmenname, ansprechpartner: m.ansprechpartner, email: m.email, status: m.status, profil: m.profil,
          merkmale: [
            ...LAENDER.filter(l => m.laender.includes(l.key)).map(l => l.titel),
            ...(m.region ? [m.region] : []),
            ...m.branchen.map(b => b.name),
            ...m.partnerschaften.flatMap(k => findeKategorie(k)?.titel ?? []),
            ...SPRACHEN.filter(s => m.sprachen.includes(s.key)).map(s => s.titel),
          ],
        }))}
      />
    </div>
  )
}
