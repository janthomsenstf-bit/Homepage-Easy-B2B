'use client'

import type { ReactNode } from 'react'
import KiFrage from '@/components/gesuch/KiFrage'
import type { KiFrageErgebnis } from '@/lib/kiPruefungTypen'
import { FELD_FRAGEN, bedingungenAus, findeKategorie, fragenAnSuchende, istBeantwortet, lueckenIn, type Frage } from '@/lib/kategorien'
import type { FragenPunkt } from './FragenListe'
import type { Schritt } from './FragenSchritte'
import { BEISPIELE } from '@/lib/beispiele'
import { Bedingungen, Beispiele, FrageFeld, LueckenHinweis } from './GesuchFragen'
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
  deaktiviert?: boolean
  /** Zusatz unter „Welche Zusammenarbeit“, nur bei älteren Gesuchen. */
  zusatz?: ReactNode
  /** Prüft eine einzelne Antwort. Ohne diese Funktion erscheint kein KI-Button. */
  kiPruefen?: (frage: string, antwort: string) => Promise<KiFrageErgebnis>
  kiZusatz?: string
}

/** Alle Fragen an den Suchenden mit ihren Eingabefeldern. Reihenfolge und Anzahl passen zu gesuchStand() in lib/kategorien. */
export function gesuchPunkte({ werte, onFeld, onAntwort, deaktiviert, zusatz, kiPruefen, kiZusatz }: Props): FragenPunkt[] {
  const kategorie = findeKategorie(werte.kategorie)
  const beispiele = BEISPIELE[kategorie?.key ?? 'anderes']
  const zeige = (key: string) => !deaktiviert && <Beispiele texte={beispiele[key]} />

  const ki = (key: string, antwort: string, uebernehmen: (text: string) => void) =>
    kiPruefen && !deaktiviert && (
      <KiFrage antwort={antwort} pruefen={() => kiPruefen(key, antwort)} onUebernehmen={uebernehmen} zusatz={kiZusatz} />
    )

  const frage = (f: Frage, gruppe?: string): FragenPunkt => {
    const wert = werte.antworten[f.key] ?? ''
    return {
      key: f.key, titel: f.label, gruppe, beantwortet: istBeantwortet(wert), luecken: lueckenIn(wert), auszug: wert.trim(),
      inhalt: (
        <>
          <FrageFeld frage={f} wert={wert} onChange={onAntwort} deaktiviert={deaktiviert} />
          <LueckenHinweis text={wert} />
          {zeige(f.key)}
          {ki(f.key, wert, t => onAntwort(f.key, t))}
        </>
      ),
    }
  }

  const fragen = kategorie && fragenAnSuchende(kategorie, werte.antworten)
  const bedingungen = bedingungenAus(werte.mustHaves)
  return [
    {
      key: 'ziel', titel: FELD_FRAGEN.ziel.label, gruppe: 'Eure Zusammenarbeit',
      beantwortet: istBeantwortet(werte.ziel), luecken: lueckenIn(werte.ziel), auszug: werte.ziel.trim(),
      inhalt: (
        <>
          <div className={styles.feld}>
            <p id="ziel-hilfe" className={styles.hilfe}>{FELD_FRAGEN.ziel.hilfe}</p>
            <input
              id="ziel" value={werte.ziel} disabled={deaktiviert} onChange={e => onFeld('ziel', e.target.value)}
              aria-label={FELD_FRAGEN.ziel.label} aria-describedby="ziel-hilfe"
            />
          </div>
          <LueckenHinweis text={werte.ziel} />
          {zeige('ziel')}
          {ki('ziel', werte.ziel, t => onFeld('ziel', t))}
        </>
      ),
    },
    {
      key: 'beschreibung', titel: FELD_FRAGEN.beschreibung.label,
      beantwortet: istBeantwortet(werte.beschreibung), luecken: lueckenIn(werte.beschreibung), auszug: werte.beschreibung.trim(),
      inhalt: (
        <>
          <div className={styles.feld}>
            <p id="beschreibung-hilfe" className={styles.hilfe}>{FELD_FRAGEN.beschreibung.hilfe}</p>
            <textarea
              id="beschreibung" rows={3} value={werte.beschreibung} disabled={deaktiviert}
              onChange={e => onFeld('beschreibung', e.target.value)}
              aria-label={FELD_FRAGEN.beschreibung.label} aria-describedby="beschreibung-hilfe"
              placeholder="Was wollt ihr zusammen machen, und was ist dir dabei wichtig?"
            />
          </div>
          <LueckenHinweis text={werte.beschreibung} />
          {zeige('beschreibung')}
          {ki('beschreibung', werte.beschreibung, t => onFeld('beschreibung', t))}
          {zusatz}
        </>
      ),
    },
    {
      key: 'mustHaves', titel: FELD_FRAGEN.mustHaves.label,
      beantwortet: istBeantwortet(werte.mustHaves), luecken: lueckenIn(werte.mustHaves), auszug: bedingungen.join(', '),
      inhalt: (
        <>
          <Bedingungen wert={werte.mustHaves} onChange={w => onFeld('mustHaves', w)} deaktiviert={deaktiviert} beispiele={beispiele.mustHaves} />
          <LueckenHinweis text={werte.mustHaves} />
          {ki('mustHaves', bedingungen.join('\n'), t => onFeld('mustHaves', t))}
          <details className={styles.mehr}>
            <summary>Was wäre außerdem schön? (freiwillig){werte.niceToHaves.trim() && ' ✓'}</summary>
            <div className={styles.feld}>
              <textarea
                id="niceToHaves" rows={2} value={werte.niceToHaves} disabled={deaktiviert}
                onChange={e => onFeld('niceToHaves', e.target.value)}
                aria-label="Was wäre außerdem schön?" placeholder="Wünschenswert, aber kein Muss"
              />
            </div>
          </details>
        </>
      ),
    },
    ...(kategorie && fragen ? [
      ...fragen.gemeinsam.map(f => frage(f)),
      ...fragen.speziell.map((f, i) => frage(f, i === 0
        ? (kategorie.key === 'anderes' ? 'Zu deinem Vorhaben' : `Zur ${kategorie.titel}`)
        : undefined)),
    ] : []),
  ]
}

/** Macht aus jeder Frage eine eigene Seite. */
export function alsSchritte(punkte: FragenPunkt[]): Schritt[] {
  let gruppe = ''
  return punkte.map(p => {
    gruppe = p.gruppe ?? gruppe
    return { key: p.key, titel: p.titel, frage: { beantwortet: p.beantwortet, gruppe }, inhalt: p.inhalt }
  })
}
