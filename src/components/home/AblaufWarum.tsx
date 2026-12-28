'use client'

import { useState } from 'react'
import { ABLAUF_WARUM } from '@/lib/ideen'
import styles from './Bereiche.module.css'

const REITER = [
  { id: 'suchende', label: 'Ich suche jemanden' },
  { id: 'helfende', label: 'Ich kann helfen' },
] as const

/** Startseite, Bereich 3: Ablauf aus beiden Sichten, jeder Schritt mit „Warum“. */
export default function AblaufWarum() {
  const [aktiv, setAktiv] = useState<(typeof REITER)[number]['id']>('suchende')
  const schritte = ABLAUF_WARUM[aktiv]

  return (
    <div className={styles.ablauf}>
      <div className={styles.reiter} role="tablist" aria-label="Sicht wählen">
        {REITER.map(r => (
          <button
            key={r.id}
            type="button"
            role="tab"
            id={`reiter-${r.id}`}
            aria-selected={aktiv === r.id}
            aria-controls="ablauf-warum"
            className={`${styles.reiterKnopf} ${aktiv === r.id ? styles.reiterAktiv : ''}`}
            onClick={() => setAktiv(r.id)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <ol id="ablauf-warum" role="tabpanel" aria-labelledby={`reiter-${aktiv}`} className={styles.schritte} key={aktiv}>
        {schritte.map((s, i) => (
          <li key={s.titel}>
            <span className={styles.schrittNr}>{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h4>{s.titel}</h4>
              <p>{s.text}</p>
              <p className={styles.warum}>
                <span>Warum?</span> {s.warum}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
