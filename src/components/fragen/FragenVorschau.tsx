'use client'

import { useState } from 'react'
import InteresseForm from '@/components/InteresseForm'
import { findeKategorie } from '@/lib/kategorien'
import { Bedingungen, GemeinsameFragen, KategorieFragen, KategorieWahl } from './GesuchFragen'
import styles from './FragenVorschau.module.css'

export default function FragenVorschau() {
  const [key, setKey] = useState('vertrieb')
  const [seite, setSeite] = useState<'suchend' | 'interessent'>('suchend')
  const [antworten, setAntworten] = useState<Record<string, string>>({})
  const [zusammenarbeit, setZusammenarbeit] = useState('')
  const [bedingungen, setBedingungen] = useState('')
  const kategorie = findeKategorie(key)!
  const liste = bedingungen.split('\n').map(z => z.trim()).filter(Boolean)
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
          <>
            <section className={styles.karte}>
              <h2>Eure Zusammenarbeit</h2>
              <p className={styles.klein}>Diese Fragen bekommt jeder.</p>
              <label className={styles.feld}>
                <span>Welche Zusammenarbeit wünschst du dir?</span>
                <textarea rows={2} value={zusammenarbeit} onChange={e => setZusammenarbeit(e.target.value)}
                  placeholder="Was wollt ihr zusammen machen, und was ist dir dabei wichtig?" />
              </label>
              <Bedingungen wert={bedingungen} onChange={setBedingungen} />
              <GemeinsameFragen antworten={antworten} onAntwort={antworte} />
            </section>
            <section className={styles.karte}>
              <h2>Nur für: {kategorie.titel}</h2>
              <p className={styles.klein}>Diese Fragen wechseln mit der Kategorie.</p>
              <KategorieFragen kategorie={key} antworten={antworten} onAntwort={antworte} />
            </section>
          </>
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
