'use client'

import { ANTWORT_MAX, BEDINGUNGEN_MAX, FELD_FRAGEN, KATEGORIEN, lueckenIn, type Frage } from '@/lib/kategorien'
import styles from './Fragen.module.css'

type WahlProps = { wert: string; onWahl: (key: string) => void; deaktiviert?: boolean }

export function KategorieWahl({ wert, onWahl, deaktiviert }: WahlProps) {
  return (
    <div className={styles.wahl} role="group" aria-label="Kategorie wählen">
      {KATEGORIEN.map(k => (
        <button
          key={k.key} type="button" disabled={deaktiviert} aria-pressed={wert === k.key} onClick={() => onWahl(k.key)}
          className={`${styles.karte} ${wert === k.key ? styles.karteAn : ''}`}
        >
          <strong>{k.titel}</strong>
          <span className={styles.zweck}>{k.zweck}</span>
          <span className={styles.beispiel}>{k.beispiel}</span>
        </button>
      ))}
    </div>
  )
}

type FeldProps = {
  frage: Frage
  wert: string
  onChange: (key: string, wert: string) => void
  deaktiviert?: boolean
}

/** Eingabe zu einer Frage. Die Frage selbst steht in der Zeile zum Aufklappen. */
export function FrageFeld({ frage, wert, onChange, deaktiviert }: FeldProps) {
  const id = `frage-${frage.key}`
  return (
    <div className={styles.feld}>
      {frage.hilfe && <p id={`${id}-hilfe`} className={styles.hilfe}>{frage.hilfe}</p>}
      <textarea
        id={id} rows={2} maxLength={ANTWORT_MAX} value={wert} disabled={deaktiviert} aria-label={frage.label}
        aria-describedby={frage.hilfe ? `${id}-hilfe` : undefined}
        onChange={e => onChange(frage.key, e.target.value)}
      />
    </div>
  )
}

/** Erinnert an Platzhalter, die aus einem KI-Vorschlag stehen geblieben sind. */
export function LueckenHinweis({ text }: { text: string }) {
  const luecken = lueckenIn(text)
  return (
    <div role="status">
      {luecken.length > 0 && <p className={styles.luecke}>Bitte noch ergänzen: {luecken.join(', ')}</p>}
    </div>
  )
}

/** Zwei bis drei erfundene Antworten zur Orientierung. */
export function Beispiele({ texte }: { texte: string[] | undefined }) {
  if (!texte?.length) return null
  return (
    <div className={styles.beispiele}>
      <p>So könnte deine Antwort aussehen:</p>
      <ul>{texte.map(t => <li key={t}>„{t}“</li>)}</ul>
    </div>
  )
}

type BedingungenProps = {
  wert: string
  onChange: (wert: string) => void
  deaktiviert?: boolean
  /** Je Feld ein Beispiel, sichtbar solange das Feld leer ist. */
  beispiele?: string[]
}

/** Bis zu drei Bedingungen. Der Text bleibt zeilenweise in „mustHaves“. */
export function Bedingungen({ wert, onChange, deaktiviert, beispiele = [] }: BedingungenProps) {
  const zeilen = wert.split('\n')
  // Ältere Gesuche können mehr als drei Zeilen haben. Davon geht nichts verloren.
  const anzahl = Math.max(BEDINGUNGEN_MAX, zeilen.length)
  const felder = Array.from({ length: anzahl }, (_, i) => zeilen[i] ?? '')
  return (
    <fieldset className={styles.bedingungen} disabled={deaktiviert}>
      <legend className={styles.versteckt}>{FELD_FRAGEN.mustHaves.label}</legend>
      <p className={styles.hilfe}>{FELD_FRAGEN.mustHaves.hilfe}</p>
      {felder.map((z, i) => (
        <input
          key={i} value={z} maxLength={200} aria-label={`Bedingung ${i + 1}`} placeholder={beispiele[i] && `z. B. ${beispiele[i]}`}
          onChange={e => {
            const neu = [...felder]
            neu[i] = e.target.value
            onChange(neu.join('\n'))
          }}
        />
      ))}
    </fieldset>
  )
}
