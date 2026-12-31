'use client'

import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react'
import type { FragenPunkt } from './FragenListe'
import styles from './FragenSchritte.module.css'

export type Schritt = {
  key: string
  titel: string
  /** Zeile über der Überschrift, wenn der Schritt keine Frage ist. */
  zeile?: string
  /** Nur bei Fragen gesetzt. Sie zählen für „Frage 3 von 11“. */
  frage?: { beantwortet: boolean; gruppe: string }
  inhalt: ReactNode
  /** Kein „Weiter“, solange hier noch etwas gewählt werden muss. */
  ohneWeiter?: boolean
}

type Props = {
  schritte: Schritt[]
  aktiv: string
  setAktiv: (key: string) => void
  /** Zusätzliche Knöpfe neben „Zurück“, zum Beispiel Zwischenspeichern. */
  aktionen?: ReactNode
  /** Kleine Zeile unter den Knöpfen. */
  status?: ReactNode
}

/** Immer nur ein Schritt sichtbar. Vorwärts gleitet er von rechts herein, zurück von links. */
export default function FragenSchritte({ schritte, aktiv, setAktiv, aktionen, status }: Props) {
  const karte = useRef<HTMLDivElement>(null)
  const zuletzt = useRef(aktiv)
  const beruehrt = useRef<{ x: number; y: number } | null>(null)
  const [richtung, setRichtung] = useState<'ruhe' | 'vor' | 'zurueck'>('ruhe')

  const index = Math.max(0, schritte.findIndex(s => s.key === aktiv))
  const jetzt = schritte[index]
  const fragen = schritte.filter(s => s.frage)
  const nummer = fragen.indexOf(jetzt) + 1
  const fertig = fragen.filter(s => s.frage?.beantwortet).length
  const vorheriger = schritte[index - 1]
  const naechster = jetzt.ohneWeiter ? undefined : schritte[index + 1]

  // Richtung schon beim Zeichnen bestimmen, damit die Bewegung nie falsch herum startet.
  const [gezeigt, setGezeigt] = useState(aktiv)
  if (gezeigt !== aktiv) {
    const vorher = schritte.findIndex(s => s.key === gezeigt)
    setRichtung(index >= vorher ? 'vor' : 'zurueck')
    setGezeigt(aktiv)
  }

  useEffect(() => {
    if (zuletzt.current === aktiv) return
    zuletzt.current = aktiv
    const seite = karte.current?.querySelector<HTMLElement>(`[data-schritt="${aktiv}"]`)
    if (!karte.current || !seite) return
    const { top, bottom } = karte.current.getBoundingClientRect()
    if (top < 70 || bottom > window.innerHeight) karte.current.scrollIntoView({ block: 'start' })
    // Am Computer gleich ins Feld, auf dem Handy nicht: Dort würde die Tastatur die Frage verdecken.
    const feld = window.matchMedia('(pointer: fine)').matches && seite.dataset.art === 'frage'
      ? seite.querySelector<HTMLElement>('textarea:not(:disabled), input:not(:disabled)')
      : null
    ;(feld ?? seite.querySelector<HTMLElement>('h2'))?.focus({ preventScroll: true })
  }, [aktiv])

  // Wischen, aber nicht in Eingabefeldern: Dort markiert man damit Text.
  const start = (e: TouchEvent) => {
    const ziel = e.target as HTMLElement
    beruehrt.current = ziel.closest('textarea, input, select') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  const ende = (e: TouchEvent) => {
    const von = beruehrt.current
    beruehrt.current = null
    if (!von) return
    const dx = e.changedTouches[0].clientX - von.x
    const dy = e.changedTouches[0].clientY - von.y
    if (Math.abs(dx) < 70 || Math.abs(dy) > 50) return
    if (dx < 0 && naechster) setAktiv(naechster.key)
    if (dx > 0 && vorheriger) setAktiv(vorheriger.key)
  }

  return (
    <div className={styles.karte} ref={karte} onTouchStart={start} onTouchEnd={ende}>
      {fragen.length > 0 && (
        <div className={styles.stand}>
          <p>
            <strong>{nummer > 0 ? `Frage ${nummer} von ${fragen.length}` : `${fragen.length} Fragen`}</strong>
            <span>{fertig === fragen.length ? 'Alles beantwortet' : `${fertig} beantwortet, noch ${fragen.length - fertig}`}</span>
          </p>
          <div className={styles.leiste} role="group" aria-label="Zu einer Frage springen">
            {fragen.map((s, i) => (
              <button
                key={s.key} type="button" title={s.titel} onClick={() => setAktiv(s.key)}
                aria-label={`Frage ${i + 1}: ${s.titel}${s.frage?.beantwortet ? ' (beantwortet)' : ''}`}
                aria-current={s.key === aktiv ? 'step' : undefined}
                className={s.frage?.beantwortet ? styles.stueckAn : undefined}
              />
            ))}
          </div>
        </div>
      )}

      <div className={styles.fenster}>
        {schritte.map(s => (
          <section
            key={s.key} data-schritt={s.key} data-art={s.frage ? 'frage' : 'seite'} hidden={s.key !== jetzt.key}
            aria-labelledby={`titel-${s.key}`}
            className={richtung === 'ruhe' ? undefined : richtung === 'vor' ? styles.vonRechts : styles.vonLinks}
          >
            <p className={s.frage ? `${styles.zeile} ${styles.gruppe}` : styles.zeile}>{s.frage?.gruppe ?? s.zeile}</p>
            <h2 id={`titel-${s.key}`} tabIndex={-1}>{s.titel}</h2>
            {s.inhalt}
          </section>
        ))}
      </div>

      <div className={styles.knoepfe}>
        {vorheriger && (
          <button type="button" className={styles.zurueck} onClick={() => setAktiv(vorheriger.key)}>← Zurück</button>
        )}
        {aktionen && <div className={styles.aktionen}>{aktionen}</div>}
        {naechster && (
          <button type="button" className={styles.weiter} onClick={() => setAktiv(naechster.key)}>Weiter →</button>
        )}
      </div>
      {status}
    </div>
  )
}

/** Alle Fragen auf einen Blick, jede führt zurück zu ihrer Seite. */
export function FragenUebersicht({ punkte, onZeigen }: { punkte: FragenPunkt[]; onZeigen: (key: string) => void }) {
  return (
    <ol className={styles.uebersicht}>
      {punkte.map((p, i) => (
        <li key={p.key}>
          <button type="button" onClick={() => onZeigen(p.key)}>
            <span className={`${styles.haken} ${p.beantwortet ? styles.hakenAn : ''}`} aria-hidden="true">
              {p.beantwortet ? '✓' : i + 1}
            </span>
            <span>
              {p.titel}
              <small>{p.beantwortet ? p.auszug : p.luecken?.length ? `Bitte ergänzen: ${p.luecken.join(', ')}` : 'Noch offen'}</small>
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}
