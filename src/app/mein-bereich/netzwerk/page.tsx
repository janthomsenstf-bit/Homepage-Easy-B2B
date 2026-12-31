import Link from 'next/link'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { aktuellerBenutzer } from '@/lib/session'
import type { KategorieKey } from '@/lib/kategorien'
import MeinProfil from '@/components/netzwerk/MeinProfil'
import styles from '@/components/netzwerk/Netzwerk.module.css'

export const dynamic = 'force-dynamic'

export default async function MeinNetzwerkPage() {
  const user = await aktuellerBenutzer()
  if (!user) redirect('/login?weiter=/mein-bereich/netzwerk')

  const [branchen, m] = await Promise.all([
    prisma.branche.findMany({ orderBy: { name: 'asc' }, select: { id: true, name: true } }),
    prisma.netzwerkmitglied.findUnique({ where: { userId: user.id }, include: { branchen: { select: { id: true } } } }),
  ])

  return (
    <main className={styles.seite}>
      <div className={styles.inner}>
        <Link href="/mein-bereich" className={styles.zurueck}>← Mein Easy B2B</Link>
        <h1 className={styles.titel}>Festes Netzwerkmitglied</h1>
        <p className={styles.einleitung}>
          Trag dich einmal ein. Sucht jemand einen Kooperationspartner wie dich, melden wir uns bei dir. Du entscheidest
          jedes Mal selbst, ob du Interesse hast.
        </p>
        <MeinProfil
          branchen={branchen}
          status={m?.status ?? null}
          start={m && {
            laender: m.laender, region: m.region, branchen: m.branchen.map(b => b.id),
            partnerschaften: m.partnerschaften as KategorieKey[], sprachen: m.sprachen, profil: m.profil, einwilligung: true,
          }}
        />
      </div>
    </main>
  )
}
