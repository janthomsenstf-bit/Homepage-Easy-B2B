'use client'

import { useState } from 'react'
import type { KiFrageErgebnis } from '@/lib/kiPruefungTypen'
import styles from './KiPruefen.module.css'

type Props = {
  antwort: string
  /** Fragt die KI. Fehler werden als Error mit lesbarem Text geworfen. */
  pruefen: () => Promise<KiFrageErgebnis>
  onUebernehmen: (text: string) => void
  /** Zusatz neben der Kennzeichnung, zum Beispiel in der Vorschau. */
  zusatz?: string
}

/** KI-Hilfe für eine einzelne Frage: Starthilfe bei leerem Feld, sonst Prüfung mit Vorschlag. */
export default function KiFrage({ antwort, pruefen, onUebernehmen, zusatz }: Props) {
  const [laeuft, setLaeuft] = useState(false)
  const [fehler, setFehler] = useState('')
  const [ergebnis, setErgebnis] = useState<KiFrageErgebnis | null>(null)
  /** Bei leerem Feld gab es nichts zu bewerten, dann ist es eine Starthilfe. */
  const [warLeer, setWarLeer] = useState(false)
  const [vorher, setVorher] = useState<string | null>(null)

  async function starten() {
    setLaeuft(true)
    setFehler('')
    const leer = !antwort.trim()
    try {
      setErgebnis(await pruefen())
      setWarLeer(leer)
      setVorher(null)
    } catch (e) {
      setFehler(e instanceof Error ? e.message : 'Die KI-Prüfung hat gerade nicht geklappt.')
    } finally {
      setLaeuft(false)
    }
  }

  return (
    <div className={styles.frageKi}>
      <button type="button" className={styles.frageKnopf} onClick={starten} disabled={laeuft}>
        <span className={styles.kiMarke}>KI</span>
        {laeuft ? 'Denkt nach …' : !antwort.trim() ? 'Hilf mir bei der Antwort' : 'Antwort verbessern'}
      </button>
      <span className={styles.frageInfo}>Sendet deine Antworten an Anthropic, ohne Kontaktdaten.</span>

      <div aria-live="polite">
        {fehler && <div className={styles.fehler}>{fehler}</div>}
        {ergebnis && !laeuft && (
          <div className={styles.frageErgebnis}>
            <p className={styles.kennzeichnung}>KI-Vorschlag, bitte selbst prüfen{zusatz ? ` · ${zusatz}` : ''}</p>
            <p className={styles.frageText}>
              {!warLeer && (
                <><span className={`${styles.marke} ${styles[ergebnis.bewertung]}`}>
                  {ergebnis.bewertung === 'klar' ? 'Klar' : 'Noch vage'}
                </span>{' '}</>
              )}
              {ergebnis.hinweis}
            </p>
            {ergebnis.vorschlag && (
              <>
                <div className={styles.vorschlag}>{ergebnis.vorschlag}</div>
                {vorher === null ? (
                  <button type="button" className={styles.uebernehmen}
                    onClick={() => { setVorher(antwort); onUebernehmen(ergebnis.vorschlag) }}>
                    Vorschlag übernehmen
                  </button>
                ) : (
                  <button type="button" className={styles.uebernehmen}
                    onClick={() => { onUebernehmen(vorher); setVorher(null) }}>
                    Übernommen ✓ Rückgängig machen
                  </button>
                )}
                {ergebnis.vorschlag.includes('[') && (
                  <p className={styles.klein}>Was in [eckigen Klammern] steht, ergänzt du bitte selbst.</p>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
