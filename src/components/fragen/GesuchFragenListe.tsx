'use client'

import type { ReactNode } from 'react'
import { GEMEINSAM_SUCHEND, bedingungenAus, findeKategorie, type Frage } from '@/lib/kategorien'
import FragenListe, { type FragenPunkt } from './FragenListe'
import { Bedingungen, FrageFeld } from './GesuchFragen'
import styles from './Fragen.module.css'

type Werte = {
  ziel: string
  beschreibung: string
  mustHaves: string
  niceToHaves: string
  kategorie: string
  antworten: Record<string, string>
}

type Props = {
  werte: Werte
  onFeld: (feld: 'ziel' | 'beschreibung' | 'mustHaves' | 'niceToHaves', wert: string) => void
  onAntwort: (key: string, wert: string) => void
  offen: string | null | undefined
  setOffen: (key: string | null) => void
  deaktiviert?: boolean
  /** Zusatz unter „Welche Zusammenarbeit“, nur bei älteren Gesuchen. */
  zusatz?: ReactNode
}

/** Alle Fragen an den Suchenden. Reihenfolge und Anzahl passen zu gesuchStand() in lib/kategorien. */
export default function GesuchFragenListe({ werte, onFeld, onAntwort, offen, setOffen, deaktiviert, zusatz }: Props) {
  const kategorie = findeKategorie(werte.kategorie)

  const frage = (f: Frage, gruppe?: string): FragenPunkt => {
    const wert = werte.antworten[f.key] ?? ''
    return {
      key: f.key, titel: f.label, gruppe, beantwortet: Boolean(wert.trim()), auszug: wert.trim(),
      inhalt: <FrageFeld frage={f} wert={wert} onChange={onAntwort} deaktiviert={deaktiviert} />,
    }
  }

  const bedingungen = bedingungenAus(werte.mustHaves)
  const punkte: FragenPunkt[] = [
    {
      key: 'ziel', titel: 'Wie lautet dein Gesuch in einem Satz?', gruppe: 'Eure Zusammenarbeit',
      beantwortet: Boolean(werte.ziel.trim()), auszug: werte.ziel.trim(),
      inhalt: (
        <div className={styles.feld}>
          <p id="ziel-hilfe" className={styles.hilfe}>Das erscheint als Überschrift auf dem Marktplatz.</p>
          <input
            id="ziel" value={werte.ziel} disabled={deaktiviert} onChange={e => onFeld('ziel', e.target.value)}
            aria-label="Wie lautet dein Gesuch in einem Satz?" aria-describedby="ziel-hilfe"
            placeholder="Brennerei sucht Vertriebspartner für Bars und Restaurants"
          />
        </div>
      ),
    },
    {
      key: 'beschreibung', titel: 'Welche Zusammenarbeit wünschst du dir?',
      beantwortet: Boolean(werte.beschreibung.trim()), auszug: werte.beschreibung.trim(),
      inhalt: (
        <>
          <div className={styles.feld}>
            <textarea
              id="beschreibung" rows={4} value={werte.beschreibung} disabled={deaktiviert}
              onChange={e => onFeld('beschreibung', e.target.value)}
              aria-label="Welche Zusammenarbeit wünschst du dir?"
              placeholder="Was wollt ihr zusammen machen, und was ist dir dabei wichtig?"
            />
          </div>
          {zusatz}
        </>
      ),
    },
    {
      key: 'mustHaves', titel: 'Was muss dein Partner unbedingt mitbringen?',
      beantwortet: bedingungen.length > 0, auszug: bedingungen.join(', '),
      inhalt: (
        <>
          <Bedingungen wert={werte.mustHaves} onChange={w => onFeld('mustHaves', w)} deaktiviert={deaktiviert} />
          <div className={styles.feld}>
            <label htmlFor="niceToHaves">Was wäre außerdem schön? (freiwillig)</label>
            <textarea
              id="niceToHaves" rows={2} value={werte.niceToHaves} disabled={deaktiviert}
              onChange={e => onFeld('niceToHaves', e.target.value)} placeholder="Wünschenswert, aber kein Muss"
            />
          </div>
        </>
      ),
    },
    ...(kategorie ? [
      ...GEMEINSAM_SUCHEND.map(f => frage(f)),
      ...kategorie.suchend.map((f, i) => frage(f, i === 0
        ? (kategorie.key === 'anderes' ? 'Zu deinem Vorhaben' : `Zur ${kategorie.titel}`)
        : undefined)),
    ] : []),
  ]

  return <FragenListe punkte={punkte} offen={offen} setOffen={setOffen} />
}
