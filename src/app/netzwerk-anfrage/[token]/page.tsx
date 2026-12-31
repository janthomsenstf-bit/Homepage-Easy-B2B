import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { leseFragebogen } from '@/lib/kategorien'
import { OEFFENTLICHE_STATUS } from '@/lib/anzeigen'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import GesuchKurz from '@/components/netzwerk/GesuchKurz'
import AntwortFormular from '@/components/netzwerk/AntwortFormular'
import styles from '@/components/netzwerk/Netzwerk.module.css'

// Persönlicher Link aus der E-Mail. Öffnen allein verändert nichts, geantwortet wird per Knopf.
export const metadata: Metadata = { title: 'Gesuch für dich – Easy B2B', robots: { index: false, follow: false }, referrer: 'no-referrer' }
export const dynamic = 'force-dynamic'

export default async function NetzwerkAnfragePage({ params }: { params: { token: string } }) {
  const eintrag = await prisma.netzwerkanfrage.findUnique({
    where: { token: params.token },
    include: {
      mitglied: { select: { ansprechpartner: true } },
      anfrage: { select: { anzeigenId: true, ziel: true, beschreibung: true, mustHaves: true, vorbereitung: true, status: true, gueltigBis: true } },
    },
  })
  const g = eintrag?.anfrage
  const offen = g && OEFFENTLICHE_STATUS.includes(g.status) && g.gueltigBis >= new Date()

  return (
    <>
      <Nav />
      <main className={styles.seite}>
        <div className={styles.inner}>
          {!eintrag || !g || !offen || eintrag.status !== 'angefragt' ? (
            <section className={styles.box}>
              <h1 className={styles.titel}>
                {!eintrag ? 'Dieser Link ist nicht mehr gültig' : eintrag.status !== 'angefragt' ? 'Du hast schon geantwortet' : 'Dieses Gesuch ist abgeschlossen'}
              </h1>
              <p className={styles.text}>Bei Fragen schreib uns gern an kontakt@easy-b2b.de.</p>
            </section>
          ) : (
            <>
              <h1 className={styles.titel}>Hallo {eintrag.mitglied.ansprechpartner}</h1>
              <p className={styles.einleitung}>Dieses Unternehmen sucht einen Kooperationspartner. Passt das zu euch?</p>
              <GesuchKurz g={{ ...g, fragebogen: leseFragebogen(g.vorbereitung) }} />
              <AntwortFormular token={params.token} />
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
