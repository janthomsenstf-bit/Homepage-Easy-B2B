'use client'

import { ANTWORT_MAX, BEDINGUNGEN_MAX, KATEGORIEN, type Frage } from '@/lib/kategorien'
import styles from './Fragen.module.css'

type WahlProps = { wert: string; onWahl: (key: string) => void; deaktiviert?: boolean }

export function KategorieWahl({ wert, onWahl, deaktiviert }: WahlProps) {
  return (
    <fieldset className={styles.wahl} disabled={deaktiviert}>
      <legend className={styles.versteckt}>Kategorie wählen</legend>
      {KATEGORIEN.map(k => (
        <label key={k.key} className={`${styles.karte} ${wert === k.key ? styles.karteAn : ''}`}>
          <input
            type="radio" name="kategorie" value={k.key} checked={wert === k.key}
            onChange={() => onWahl(k.key)} className={styles.radio}
          />
          <strong>{k.titel}</strong>
          <span className={styles.zweck}>{k.zweck}</span>
          <span className={styles.beispiel}>{k.beispiel}</span>
        </label>
      ))}
    </fieldset>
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
        placeholder={frage.beispiel ? `Zum Beispiel: ${frage.beispiel}` : undefined}
      />
    </div>
  )
}

type BedingungenProps = { wert: string; onChange: (wert: string) => void; deaktiviert?: boolean }

const BEISPIELE = ['z. B. Kontakte in der Branche', 'z. B. Erfahrung mit ähnlichen Projekten', 'z. B. regelmäßig vor Ort']

/** Bis zu drei Bedingungen. Der Text bleibt zeilenweise in „mustHaves“. */
export function Bedingungen({ wert, onChange, deaktiviert }: BedingungenProps) {
  const zeilen = wert.split('\n')
  // Ältere Gesuche können mehr als drei Zeilen haben. Davon geht nichts verloren.
  const anzahl = Math.max(BEDINGUNGEN_MAX, zeilen.length)
  const felder = Array.from({ length: anzahl }, (_, i) => zeilen[i] ?? '')
  return (
    <fieldset className={styles.bedingungen} disabled={deaktiviert}>
      <legend className={styles.versteckt}>Was muss dein Partner unbedingt mitbringen?</legend>
      <p className={styles.hilfe}>Höchstens drei Punkte. Jeder Interessent beantwortet sie einzeln.</p>
      {felder.map((z, i) => (
        <input
          key={i} value={z} maxLength={200} aria-label={`Bedingung ${i + 1}`} placeholder={BEISPIELE[i]}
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
