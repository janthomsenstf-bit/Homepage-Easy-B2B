'use client'

import type { ReactNode } from 'react'
import KiFrage from '@/components/gesuch/KiFrage'
import type { KiFrageErgebnis } from '@/lib/kiPruefungTypen'
import { FELD_FRAGEN, GEMEINSAM_SUCHEND, bedingungenAus, findeKategorie, type Frage } from '@/lib/kategorien'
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
  /** Prüft eine einzelne Antwort. Ohne diese Funktion erscheint kein KI-Button. */
  kiPruefen?: (frage: string, antwort: string) => Promise<KiFrageErgebnis>
  kiZusatz?: string
}

/** Alle Fragen an den Suchenden. Reihenfolge und Anzahl passen zu gesuchStand() in lib/kategorien. */
export default function GesuchFragenListe({ werte, onFeld, onAntwort, offen, setOffen, deaktiviert, zusatz, kiPruefen, kiZusatz }: Props) {
  const kategorie = findeKategorie(werte.kategorie)

  const ki = (key: string, antwort: string, uebernehmen: (text: string) => void) =>
    kiPruefen && !deaktiviert && (
      <KiFrage antwort={antwort} pruefen={() => kiPruefen(key, antwort)} onUebernehmen={uebernehmen} zusatz={kiZusatz} />
    )

  const frage = (f: Frage, gruppe?: string): FragenPunkt => {
    const wert = werte.antworten[f.key] ?? ''
    return {
      key: f.key, titel: f.label, gruppe, beantwortet: Boolean(wert.trim()), auszug: wert.trim(),
      inhalt: (
        <>
          <FrageFeld frage={f} wert={wert} onChange={onAntwort} deaktiviert={deaktiviert} />
          {ki(f.key, wert, t => onAntwort(f.key, t))}
        </>
      ),
    }
  }

  const bedingungen = bedingungenAus(werte.mustHaves)
  const punkte: FragenPunkt[] = [
    {
      key: 'ziel', titel: FELD_FRAGEN.ziel.label, gruppe: 'Eure Zusammenarbeit',
      beantwortet: Boolean(werte.ziel.trim()), auszug: werte.ziel.trim(),
      inhalt: (
        <>
          <div className={styles.feld}>
            <p id="ziel-hilfe" className={styles.hilfe}>{FELD_FRAGEN.ziel.hilfe}</p>
            <input
              id="ziel" value={werte.ziel} disabled={deaktiviert} onChange={e => onFeld('ziel', e.target.value)}
              aria-label={FELD_FRAGEN.ziel.label} aria-describedby="ziel-hilfe"
              placeholder="Brennerei sucht Vertriebspartner für Bars und Restaurants"
            />
          </div>
          {ki('ziel', werte.ziel, t => onFeld('ziel', t))}
        </>
      ),
    },
    {
      key: 'beschreibung', titel: FELD_FRAGEN.beschreibung.label,
      beantwortet: Boolean(werte.beschreibung.trim()), auszug: werte.beschreibung.trim(),
      inhalt: (
        <>
          <div className={styles.feld}>
            <textarea
              id="beschreibung" rows={4} value={werte.beschreibung} disabled={deaktiviert}
              onChange={e => onFeld('beschreibung', e.target.value)}
              aria-label={FELD_FRAGEN.beschreibung.label}
              placeholder="Was wollt ihr zusammen machen, und was ist dir dabei wichtig?"
            />
          </div>
          {ki('beschreibung', werte.beschreibung, t => onFeld('beschreibung', t))}
          {zusatz}
        </>
      ),
    },
    {
      key: 'mustHaves', titel: FELD_FRAGEN.mustHaves.label,
      beantwortet: bedingungen.length > 0, auszug: bedingungen.join(', '),
      inhalt: (
        <>
          <Bedingungen wert={werte.mustHaves} onChange={w => onFeld('mustHaves', w)} deaktiviert={deaktiviert} />
          {ki('mustHaves', bedingungen.join('\n'), t => onFeld('mustHaves', t))}
          <div className={styles.feld} style={{ marginTop: 22 }}>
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
