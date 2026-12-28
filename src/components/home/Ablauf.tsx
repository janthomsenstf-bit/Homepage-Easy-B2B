'use client'

import { useState } from 'react'
import Link from 'next/link'
import { STEPS_SUCHENDE, STEPS_INTERESSENTEN } from '@/components/ProcessSection'
import styles from '@/app/page.module.css'

const REITER = [
  { id: 'suchende', label: 'Du suchst jemanden', schritte: STEPS_SUCHENDE },
  { id: 'helfende', label: 'Du kannst helfen', schritte: STEPS_INTERESSENTEN },
] as const

export default function Ablauf() {
  const [aktiv, setAktiv] = useState<(typeof REITER)[number]['id']>('suchende')
  const reiter = REITER.find(r => r.id === aktiv) ?? REITER[0]

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="Sicht wählen">
        {REITER.map(r => (
          <button
            key={r.id}
            type="button"
            role="tab"
            id={`tab-${r.id}`}
            aria-selected={aktiv === r.id}
            aria-controls="ablauf-schritte"
            className={`${styles.tab} ${aktiv === r.id ? styles.tabActive : ''}`}
            onClick={() => setAktiv(r.id)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <ol id="ablauf-schritte" role="tabpanel" aria-labelledby={`tab-${aktiv}`} className={styles.steps}>
        {reiter.schritte.map(s => (
          <li key={s.nr} className={styles.step}>
            <span className={styles.stepNr}>{String(s.nr).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            {'trust' in s && s.trust ? <span className={styles.stepTrust}>✓ {s.trust}</span> : null}
          </li>
        ))}
      </ol>

      <p className={styles.stepsNote}>
        Keine Vermittlungsgarantie, aber eine ehrliche Rückmeldung. Wie ihr danach zusammenarbeitet, entscheidet ihr
        selbst. <Link href="/so-funktioniert-es">Ausführlich erklärt →</Link>
      </p>
    </>
  )
}
