'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './FragenListe.module.css'

export type FragenPunkt = {
  key: string
  titel: string
  /** Überschrift, die vor diesem Punkt steht. */
  gruppe?: string
  beantwortet: boolean
  /** Offen gebliebene Platzhalter in der Antwort. */
  luecken?: string[]
  /** Kurzer Auszug der Antwort, sichtbar wenn die Frage zugeklappt ist. */
  auszug?: string
  inhalt: ReactNode
}

type Props = {
  punkte: FragenPunkt[]
  /** undefined: Beim ersten Anzeigen öffnet sich die erste offene Frage. */
  offen: string | null | undefined
  setOffen: (key: string | null) => void
}

/** Jede Frage einzeln zum Aufklappen, mit Nummer und Fortschritt. */
export default function FragenListe({ punkte, offen, setOffen }: Props) {
  const liste = useRef<HTMLOListElement>(null)
  const springen = useRef(false)
  const gesamt = punkte.length
  const fertig = punkte.filter(p => p.beantwortet).length

  useEffect(() => {
    if (offen === undefined) setOffen(punkte.find(p => !p.beantwortet)?.key ?? null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Nach „Weiter“ zur nächsten Frage scrollen und gleich ins Feld springen.
  useEffect(() => {
    if (!springen.current || !offen) return
    springen.current = false
    const zeile = liste.current?.querySelector<HTMLElement>(`[data-frage="${offen}"]`)
    zeile?.scrollIntoView({ block: 'start' })
    zeile?.querySelector<HTMLElement>('textarea, input')?.focus({ preventScroll: true })
  }, [offen])

  const weiter = (i: number) => {
    const naechste = punkte[i + 1]
    springen.current = Boolean(naechste)
    setOffen(naechste?.key ?? null)
  }

  return (
    <div>
      <div className={styles.stand}>
        <p>
          <strong>{fertig} von {gesamt} Fragen beantwortet</strong>
          <span>{fertig === gesamt ? 'Alles beantwortet' : `Noch ${gesamt - fertig}`}</span>
        </p>
        <div className={styles.balken} aria-hidden="true">
          <div style={{ width: `${(fertig / gesamt) * 100}%` }} />
        </div>
      </div>

      <ol className={styles.liste} ref={liste}>
        {punkte.map((p, i) => {
          const auf = offen === p.key
          return (
            <li key={p.key} data-frage={p.key} className={styles.punkt}>
              {p.gruppe && <p className={styles.gruppe}>{p.gruppe}</p>}
              <div className={`${styles.zeile} ${auf ? styles.zeileAuf : ''}`}>
                <button
                  type="button" className={styles.kopf} aria-expanded={auf}
                  aria-controls={`inhalt-${p.key}`} onClick={() => setOffen(auf ? null : p.key)}
                >
                  <span className={`${styles.haken} ${p.beantwortet ? styles.hakenAn : ''}`} aria-hidden="true">
                    {p.beantwortet ? '✓' : ''}
                  </span>
                  <span className={styles.text}>
                    <span className={styles.nummer}>
                      Frage {i + 1} von {gesamt}
                      <span className={styles.versteckt}>{p.beantwortet ? ', beantwortet' : ', offen'}</span>
                    </span>
                    <span className={styles.titel}>{p.titel}</span>
                    {!auf && p.auszug && <span className={styles.auszug}>{p.auszug}</span>}
                  </span>
                  <span className={styles.pfeil} aria-hidden="true">{auf ? '−' : '+'}</span>
                </button>
                <div id={`inhalt-${p.key}`} className={styles.inhalt} hidden={!auf}>
                  {p.inhalt}
                  <button type="button" className={styles.weiter} onClick={() => weiter(i)}>
                    {i + 1 < gesamt ? `Weiter zu Frage ${i + 2}` : 'Fertig'}
                  </button>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
