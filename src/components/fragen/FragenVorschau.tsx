'use client'

import { useState } from 'react'
import InteresseForm from '@/components/InteresseForm'
import { bedingungenAus, findeKategorie } from '@/lib/kategorien'
import { KategorieWahl } from './GesuchFragen'
import GesuchFragenListe from './GesuchFragenListe'
import type { KiFrageErgebnis } from '@/lib/kiPruefungTypen'
import styles from './FragenVorschau.module.css'

/** Hier antwortet keine echte KI, nur ein festes Beispiel zum Ansehen. */
async function beispielPruefung(_frage: string, antwort: string): Promise<KiFrageErgebnis> {
  await new Promise(r => setTimeout(r, 900))
  return {
    bewertung: 'duenn',
    hinweis: 'Das ist ein guter Anfang. Ein Partner möchte noch wissen, wo und ab wann.',
    vorschlag: `${antwort.trim().replace(/[.!]$/, '')}, in [Region ergänzen] ab [Monat ergänzen].`,
  }
}

export default function FragenVorschau() {
  const [key, setKey] = useState('vertrieb')
  const [seite, setSeite] = useState<'suchend' | 'interessent'>('suchend')
  const [antworten, setAntworten] = useState<Record<string, string>>({})
  const [felder, setFelder] = useState({ ziel: '', beschreibung: '', mustHaves: '', niceToHaves: '' })
  const [offen, setOffen] = useState<string | null | undefined>(undefined)
  const [hinweis, setHinweis] = useState('Im echten Formular wird hier automatisch gespeichert.')
  const kategorie = findeKategorie(key)!
  const liste = bedingungenAus(felder.mustHaves)
  const antworte = (k: string, wert: string) => setAntworten(a => ({ ...a, [k]: wert }))

  return (
    <main className={styles.seite}>
      <div className={styles.inner}>
        <p className={styles.hinweis}>Vorschau zum Durchklicken. Hier wird nichts gespeichert oder gesendet.</p>
        <h1>Welche Partnerschaft suchst du?</h1>
        <p className={styles.lead}>Wähl eine Kategorie und sieh dir an, was beide Seiten gefragt werden.</p>
        <KategorieWahl wert={key} onWahl={setKey} />

        <div className={styles.umschalter} role="group" aria-label="Ansicht">
          <button type="button" aria-pressed={seite === 'suchend'} onClick={() => setSeite('suchend')}>Fragen an den Suchenden</button>
          <button type="button" aria-pressed={seite === 'interessent'} onClick={() => setSeite('interessent')}>Fragen an den Interessenten</button>
        </div>

        {seite === 'suchend' ? (
          <section className={styles.karte}>
            <GesuchFragenListe
              werte={{ ...felder, kategorie: key, antworten }} offen={offen} setOffen={setOffen}
              onFeld={(feld, wert) => setFelder(f => ({ ...f, [feld]: wert }))} onAntwort={antworte}
              kiPruefen={beispielPruefung} kiZusatz="nur ein Beispiel"
            />
            <div className={styles.leiste}>
              <button type="button" onClick={() => setHinweis('In der Vorschau wird nichts gespeichert.')}>Zwischenspeichern</button>
              <p role="status">{hinweis}</p>
            </div>
          </section>
        ) : (
          <InteresseForm
            key={key} anfrageId="" anzeigenId="" kategorie={kategorie.key} vorschau
            bedingungen={liste.length > 0 ? liste : ['Beispiel: Erfahrung in der Branche', 'Beispiel: regelmäßig vor Ort']}
          />
        )}
      </div>
    </main>
  )
}
