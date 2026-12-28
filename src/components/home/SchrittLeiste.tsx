'use client'

import { useEffect, useState } from 'react'
import styles from './Schritte.module.css'

export const SCHRITTE = [
  { id: 'fuer-wen', label: 'Für welche Situationen' },
  { id: 'gesuche', label: 'Beispiele' },
  { id: 'ablauf', label: 'So funktioniert es' },
  { id: 'pruefung', label: 'Worauf wir achten' },
] as const

/** Feste Schritt-Anzeige am Rand (nur auf breiten Bildschirmen). */
export default function SchrittLeiste() {
  const [aktiv, setAktiv] = useState<string | null>(null)

  useEffect(() => {
    const els = SCHRITTE.map(s => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    const pruefen = () => {
      const mitte = window.innerHeight * 0.45
      let treffer: string | null = null
      for (const el of els) {
        const r = el.getBoundingClientRect()
        if (r.top <= mitte && r.bottom > mitte) treffer = el.id
      }
      setAktiv(treffer)
    }
    pruefen()
    window.addEventListener('scroll', pruefen, { passive: true })
    window.addEventListener('resize', pruefen)
    return () => {
      window.removeEventListener('scroll', pruefen)
      window.removeEventListener('resize', pruefen)
    }
  }, [])

  const index = SCHRITTE.findIndex(s => s.id === aktiv)

  return (
    <nav className={`${styles.leiste} ${aktiv ? styles.leisteAn : ''}`} aria-label="Schritte auf dieser Seite">
      <ol>
        {SCHRITTE.map((s, i) => (
          <li key={s.id} className={`${i === index ? styles.jetzt : ''} ${i < index ? styles.erledigt : ''}`}>
            <a href={`#${s.id}`}>
              <span className={styles.punkt}>{i + 1}</span>
              <span className={styles.label}>{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
