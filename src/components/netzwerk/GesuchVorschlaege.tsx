'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Passung } from '@/lib/netzwerk'
import styles from './Netzwerk.module.css'

export type AnfrageStand = 'angefragt' | 'zugesagt' | 'abgesagt' | 'interessent'
export type Vorschlag = {
  id: string
  firmenname: string
  ansprechpartner: string
  region: string
  profil: string
  passung: Passung | null
  stand: AnfrageStand | null
}

const STAND: Record<AnfrageStand, string> = {
  angefragt: 'Angefragt, Antwort steht aus',
  zugesagt: 'Hat zugesagt, siehe Interessenten',
  abgesagt: 'Passt gerade nicht',
  interessent: 'Hat sich schon selbst gemeldet',
}

type Props = {
  gesuchId: string
  /** Passende Mitglieder, die besten zuerst, danach alle schon angefragten. */
  vorschlaege: Vorschlag[]
  /** Übrige aktive Mitglieder, die der Betreiber trotzdem von Hand vorschlagen kann. */
  weitere: { id: string; firmenname: string }[]
  /** Angefragt wird erst, wenn das Gesuch freigegeben ist. */
  freigegeben: boolean
  nurAnsehen?: boolean
}

export default function GesuchVorschlaege({ gesuchId, vorschlaege, weitere, freigegeben, nurAnsehen }: Props) {
  const router = useRouter()
  const [angefragt, setAngefragt] = useState<string[]>([])
  const [laedt, setLaedt] = useState('')
  const [fehler, setFehler] = useState('')
  const [auswahl, setAuswahl] = useState('')

  async function anfragen(mitgliedId: string) {
    setFehler('')
    if (nurAnsehen) return setAngefragt(a => [...a, mitgliedId])
    setLaedt(mitgliedId)
    try {
      const res = await fetch(`/api/dashboard/gesuche/${gesuchId}/netzwerk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mitgliedId }),
      })
      const daten = await res.json()
      if (!res.ok) return setFehler(daten.error || 'Das hat nicht geklappt.')
      setAngefragt(a => [...a, mitgliedId])
      setAuswahl('')
      router.refresh()
    } catch {
      setFehler('Keine Verbindung. Bitte versuch es noch einmal.')
    } finally {
      setLaedt('')
    }
  }

  const uebrig = weitere.filter(w => !angefragt.includes(w.id))

  return (
    <section className={styles.box}>
      <h2>Passende Netzwerkmitglieder ({vorschlaege.length})</h2>
      <p className={styles.leise}>
        {freigegeben
          ? 'Mit „Anfragen“ bekommt das Mitglied dieses Gesuch anonym per E-Mail.'
          : 'Sobald das Gesuch freigegeben ist, kannst du diese Mitglieder anfragen.'}
      </p>
      {fehler && <p className={styles.fehler} role="alert">{fehler}</p>}

      {vorschlaege.length === 0 && <p className={styles.hinweis}>Zu diesem Gesuch passt gerade kein Mitglied.</p>}
      <ul className={styles.liste}>
        {vorschlaege.map(v => {
          const stand = v.stand ?? (angefragt.includes(v.id) ? 'angefragt' : null)
          return (
            <li key={v.id} className={styles.eintrag}>
              <div className={styles.kopfzeile}>
                <div>
                  <h3>{v.firmenname}</h3>
                  <p className={styles.leise}>{[v.ansprechpartner, v.region].filter(Boolean).join(' · ')}</p>
                </div>
                {stand
                  ? <span className={styles.stufe} role="status">{STAND[stand]}</span>
                  : <button type="button" className={styles.knopf} disabled={!freigegeben || Boolean(laedt)} onClick={() => anfragen(v.id)}>
                      {laedt === v.id ? 'Wird gesendet …' : 'Anfragen'}
                    </button>}
              </div>
              {v.passung && (
                <ul className={styles.gruende}>
                  <li className={`${styles.grund} ${styles.stufe} ${v.passung.stufe === 'gut' ? styles.gut : ''}`}>
                    {v.passung.stufe === 'gut' ? 'Passt gut' : 'Passt teilweise'}
                  </li>
                  {v.passung.gruende.map(g => (
                    <li key={g.text} className={`${styles.grund} ${g.passt ? styles.passt : ''}`}>
                      {g.passt ? '✓' : '–'} {g.text}
                    </li>
                  ))}
                </ul>
              )}
              {v.profil && <p className={styles.text}>{v.profil}</p>}
            </li>
          )
        })}
      </ul>

      {uebrig.length > 0 && (
        <div className={styles.feld}>
          <label htmlFor={`nm-weitere-${gesuchId}`}>Jemand anderen vorschlagen</label>
          <div className={styles.knoepfe}>
            <select id={`nm-weitere-${gesuchId}`} style={{ flex: '1 1 220px' }} value={auswahl} onChange={e => setAuswahl(e.target.value)}>
              <option value="">Mitglied auswählen</option>
              {uebrig.map(w => <option key={w.id} value={w.id}>{w.firmenname}</option>)}
            </select>
            <button type="button" className={styles.zweit} disabled={!auswahl || !freigegeben || Boolean(laedt)} onClick={() => anfragen(auswahl)}>
              Anfragen
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
