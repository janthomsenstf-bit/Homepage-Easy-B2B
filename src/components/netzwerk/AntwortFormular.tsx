'use client'

import { useState } from 'react'
import styles from './Netzwerk.module.css'

export default function AntwortFormular({ token, nurAnsehen }: { token: string; nurAnsehen?: boolean }) {
  const [nachricht, setNachricht] = useState('')
  const [fertig, setFertig] = useState<'ja' | 'nein' | null>(null)
  const [laedt, setLaedt] = useState(false)
  const [fehler, setFehler] = useState('')

  async function antworte(antwort: 'ja' | 'nein') {
    setFehler('')
    if (antwort === 'ja' && !nachricht.trim()) return setFehler('Bitte schreib kurz, warum ihr zusammenpasst.')
    if (nurAnsehen) return setFertig(antwort)
    setLaedt(true)
    try {
      const res = await fetch('/api/netzwerk/antwort', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, antwort, nachricht }),
      })
      const daten = await res.json()
      if (!res.ok) return setFehler(daten.error || 'Das hat nicht geklappt.')
      setFertig(antwort)
    } catch {
      setFehler('Keine Verbindung. Bitte versuch es noch einmal.')
    } finally {
      setLaedt(false)
    }
  }

  if (fertig) {
    return (
      <section className={styles.box} role="status">
        <h2>{fertig === 'ja' ? 'Danke, das freut uns' : 'Danke für deine Antwort'}</h2>
        <p className={styles.text}>
          {fertig === 'ja'
            ? 'Wir schauen uns eure Passung an und sprechen mit dem suchenden Unternehmen. Kontaktdaten geben wir erst weiter, wenn beide Seiten zustimmen.'
            : 'Kein Problem. Wir melden uns, wenn ein anderes Gesuch zu dir passt.'}
        </p>
      </section>
    )
  }

  return (
    <section className={styles.box}>
      <h2>Kannst du dir eine Zusammenarbeit vorstellen?</h2>
      <div className={styles.feld}>
        <label htmlFor="nm-nachricht">Was bringst du ein, und erfüllst du die Bedingungen?</label>
        <textarea id="nm-nachricht" maxLength={5000} value={nachricht} onChange={e => setNachricht(e.target.value)} />
      </div>
      {fehler && <p className={styles.fehler} role="alert">{fehler}</p>}
      <div className={styles.knoepfe} style={{ marginTop: 16 }}>
        <button type="button" className={styles.knopf} disabled={laedt} onClick={() => antworte('ja')}>Ja, ich habe Interesse</button>
        <button type="button" className={styles.zweit} disabled={laedt} onClick={() => antworte('nein')}>Passt gerade nicht</button>
      </div>
    </section>
  )
}
