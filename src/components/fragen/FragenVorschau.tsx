'use client'

import { useState } from 'react'
import InteresseForm from '@/components/InteresseForm'
import type { KiFrageErgebnis } from '@/lib/kiPruefungTypen'
import { bedingungenAus, findeKategorie } from '@/lib/kategorien'
import FragenSchritte, { FragenUebersicht } from './FragenSchritte'
import { KategorieWahl } from './GesuchFragen'
import { alsSchritte, gesuchPunkte } from './gesuchPunkte'
import styles from './FragenVorschau.module.css'

/** Hier antwortet keine echte KI, nur ein festes Beispiel zum Ansehen. */
async function beispielPruefung(_frage: string, antwort: string): Promise<KiFrageErgebnis> {
  await new Promise(r => setTimeout(r, 900))
  const text = antwort.trim().replace(/[.!]$/, '')
  return {
    bewertung: 'duenn',
    hinweis: text
      ? 'Das ist ein guter Anfang. Ein Partner möchte noch wissen, wo und ab wann.'
      : 'Hier hilft es einem Partner, wenn du kurz sagst, was, wo und ab wann.',
    vorschlag: text
      ? `${text}, in [Region ergänzen] ab [Monat ergänzen].`
      : 'Wir möchten gemeinsam [Vorhaben ergänzen], in [Region ergänzen] ab [Monat ergänzen].',
  }
}

export default function FragenVorschau() {
  const [key, setKey] = useState('')
  const [seite, setSeite] = useState<'suchend' | 'interessent'>('suchend')
  const [antworten, setAntworten] = useState<Record<string, string>>({})
  const [felder, setFelder] = useState({ ziel: '', beschreibung: '', mustHaves: '', niceToHaves: '' })
  const [schritt, setSchritt] = useState('kategorie')
  const [hinweis, setHinweis] = useState('Im echten Formular wird hier automatisch gespeichert.')
  const kategorie = findeKategorie(key)
  const liste = bedingungenAus(felder.mustHaves)

  const punkte = gesuchPunkte({
    werte: { ...felder, kategorie: key, antworten },
    onFeld: (feld, wert) => setFelder(f => ({ ...f, [feld]: wert })),
    onAntwort: (k, wert) => setAntworten(a => ({ ...a, [k]: wert })),
    kiPruefen: beispielPruefung, kiZusatz: 'nur ein Beispiel',
  })

  return (
    <main className={styles.seite}>
      <div className={styles.inner}>
        <p className={styles.hinweis}>Vorschau zum Durchklicken. Hier wird nichts gespeichert oder gesendet.</p>
        <div className={styles.umschalter} role="group" aria-label="Ansicht">
          <button type="button" aria-pressed={seite === 'suchend'} onClick={() => setSeite('suchend')}>Fragen an den Suchenden</button>
          <button type="button" aria-pressed={seite === 'interessent'} onClick={() => { setSeite('interessent'); if (!key) setKey('vertrieb') }}>Fragen an den Interessenten</button>
        </div>

        {seite === 'suchend' ? (
          <FragenSchritte
            aktiv={schritt} setAktiv={setSchritt}
            schritte={[
              {
                key: 'kategorie', titel: 'Welche Partnerschaft suchst du?', ohneWeiter: !kategorie,
                zeile: 'Bei Easy B2B geht es um Zusammenarbeit, nicht um den direkten Verkauf.',
                inhalt: <KategorieWahl wert={key} onWahl={k => { setKey(k); setSchritt('ziel') }} />,
              },
              ...(kategorie ? [
                ...alsSchritte(punkte),
                {
                  key: 'fertig', titel: 'Dein Gesuch im Überblick',
                  zeile: 'Im echten Formular folgen vorher noch Unternehmen und Kontakt. Hier reichst du dein Gesuch dann ein.',
                  inhalt: <FragenUebersicht punkte={punkte} onZeigen={setSchritt} />,
                },
              ] : []),
            ]}
            aktionen={kategorie && (
              <button type="button" className={styles.speichern} onClick={() => setHinweis('In der Vorschau wird nichts gespeichert.')}>Zwischenspeichern</button>
            )}
            status={<p className={styles.status} role="status">{hinweis}</p>}
          />
        ) : (
          <>
            <div className={styles.wahl}><KategorieWahl wert={key} onWahl={setKey} /></div>
            <InteresseForm
              key={key} anfrageId="" anzeigenId="" kategorie={kategorie?.key} vorschau
              bedingungen={liste.length > 0 ? liste : ['Beispiel: Erfahrung in der Branche', 'Beispiel: regelmäßig vor Ort']}
            />
          </>
        )}
      </div>
    </main>
  )
}
