'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import AnzeigeCard from '@/components/AnzeigeCard'
import type { KategorieKey } from '@/lib/kategorien'
import AbgelaufeneBeispiele from '@/components/AbgelaufeneBeispiele'
import styles from './Bereiche.module.css'

interface Anfrage {
  id: string
  anzeigenId: string
  richtung: string
  ziel?: string | null
  branche: { name: string }
  beschreibung: string
  reifegrad: string
  gueltigBis: string
  kategorie?: KategorieKey | null
}

const RICHTUNG: Record<string, string> = { dk_de: 'DK → DE', de_dk: 'DE → DK' }
const REIFE: Record<string, string> = { idee: 'Erste Idee', konzept: 'Wir planen', bereit: 'Gut vorbereitet', sofort: 'Startklar' }

/** Startseite: die neuesten echten Gesuche, dazu abgelaufene Beispiele. */
export default function MarktplatzVorschau() {
  const [aktuell, setAktuell] = useState<Anfrage[] | null>(null)

  useEffect(() => {
    fetch('/api/anfragen')
      .then(r => (r.ok ? r.json() : []))
      .then(d => setAktuell(Array.isArray(d) ? d.slice(0, 3) : []))
      .catch(() => setAktuell([]))
  }, [])

  return (
    <>
      {aktuell && aktuell.length > 0 && (
        <>
          <h3 className={styles.zwischen}>Aktuell auf dem Marktplatz</h3>
          <div className={styles.aktuell}>
            {aktuell.map(a => (
              <AnzeigeCard
                key={a.id}
                id={a.anzeigenId}
                richtung={RICHTUNG[a.richtung] ?? a.richtung}
                titel={a.ziel ?? undefined}
                branche={a.branche?.name ?? ''}
                beschreibung={a.beschreibung}
                reifegrad={REIFE[a.reifegrad] ?? a.reifegrad}
                reifeStufe={Object.keys(REIFE).indexOf(a.reifegrad)}
                gueltigBis={a.gueltigBis}
                kategorie={a.kategorie}
              />
            ))}
          </div>
        </>
      )}

      <h3 className={styles.zwischen}>Schon abgelaufen, zur Anregung</h3>
      <p className={styles.zwischenText}>Erfundene Beispiele. Sie zeigen, was man auf dem Marktplatz suchen kann.</p>
      <div style={{ marginTop: 20 }}>
        <AbgelaufeneBeispiele anzahl={3} />
      </div>

      <div className={styles.ideenFuss}>
        <Link href="/marktplatz" className={styles.btnNavy}>
          Zum Marktplatz →
        </Link>
        <Link href="/anfrage-einreichen" className={styles.linkPfeil}>
          Eigenes Gesuch aufgeben →
        </Link>
      </div>
    </>
  )
}
