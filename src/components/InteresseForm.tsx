'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from './InteresseForm.module.css'

interface InteresseFormProps {
  anfrageId: string
  anzeigenId: string
}

const FRAGEN = [
  { key: 'passt', label: 'Was passt?', hilfe: 'Erfahrung, Kunden, Region, Branche: warum bist du die richtige Wahl?', pflicht: true },
  { key: 'fehlt', label: 'Was fehlt noch?', hilfe: 'Ehrlich gesagt: Was müsstest du noch klären oder lernen?', pflicht: false },
  { key: 'schritt', label: 'Wie sähe dein erster Schritt aus?', hilfe: 'Zum Beispiel ein Termin, ein Testlauf oder ein erstes Gespräch.', pflicht: false },
] as const

export default function InteresseForm({ anfrageId, anzeigenId }: InteresseFormProps) {
  const [daten, setDaten] = useState({
    firmenname: '', ansprechpartner: '', email: '', telefon: '',
    passt: '', fehlt: '', schritt: '',
  })
  const [laedt, setLaedt] = useState(false)
  const [fehler, setFehler] = useState<string | null>(null)
  const [fertig, setFertig] = useState(false)

  const aendern = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setDaten(d => ({ ...d, [name]: value }))
  }

  const absenden = async (e: React.FormEvent) => {
    e.preventDefault()
    setFehler(null)
    setLaedt(true)
    const nachricht = FRAGEN
      .filter(f => daten[f.key].trim())
      .map(f => `${f.label}\n${daten[f.key].trim()}`)
      .join('\n\n')
    try {
      const res = await fetch('/api/interessenten/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          anfrageId,
          firmenname: daten.firmenname,
          ansprechpartner: daten.ansprechpartner,
          email: daten.email,
          telefon: daten.telefon,
          nachricht,
        }),
      })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || 'Das hat leider nicht geklappt.')
      }
      setFertig(true)
    } catch (err) {
      setFehler(err instanceof Error ? err.message : 'Das hat leider nicht geklappt.')
    } finally {
      setLaedt(false)
    }
  }

  if (fertig) {
    return (
      <div className={styles.erfolg}>
        <span className={styles.label}>Gesendet</span>
        <h2>Danke, wir haben deine Nachricht.</h2>
        <p>Eine Bestätigung geht an <strong>{daten.email}</strong>. So geht es weiter:</p>
        <ol className={styles.schritte}>
          <li><strong>Wir lesen deine Nachricht</strong> und melden uns, falls wir Fragen haben.</li>
          <li><strong>Kurze Prüfung</strong> von Firma, E-Mail und Telefon. Das schützt beide Seiten.</li>
          <li><strong>Wenn es passt,</strong> stellen wir dich dem suchenden Unternehmen vor. Kontaktdaten gibt es erst, wenn beide Ja sagen.</li>
        </ol>
        <div className={styles.knoepfe}>
          <Link href="/marktplatz" className={styles.btnNavy}>Weitere Gesuche ansehen →</Link>
          <Link href={`/anzeige/${anzeigenId}`} className={styles.btnLight}>Zurück zum Gesuch</Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={absenden} className={styles.form}>
      {fehler && <div className={styles.fehler}>{fehler}</div>}

      <fieldset className={styles.teil}>
        <legend className={styles.label}>Deine Antwort</legend>
        {FRAGEN.map(f => (
          <div key={f.key} className={styles.feld}>
            <label htmlFor={f.key}>
              {f.label} {!f.pflicht && <span className={styles.optional}>optional</span>}
            </label>
            <span className={styles.hilfe}>{f.hilfe}</span>
            <textarea
              id={f.key}
              name={f.key}
              rows={f.pflicht ? 5 : 3}
              value={daten[f.key]}
              onChange={aendern}
              required={f.pflicht}
              disabled={laedt}
            />
          </div>
        ))}
      </fieldset>

      <fieldset className={styles.teil}>
        <legend className={styles.label}>Über dich</legend>
        <p className={styles.hinweis}>Diese Angaben sieht das suchende Unternehmen erst, wenn beide Seiten zustimmen.</p>
        <div className={styles.reihe}>
          <div className={styles.feld}>
            <label htmlFor="firmenname">Unternehmen</label>
            <input id="firmenname" name="firmenname" value={daten.firmenname} onChange={aendern} required disabled={laedt} placeholder="z. B. Muster Handel GmbH" />
          </div>
          <div className={styles.feld}>
            <label htmlFor="ansprechpartner">Dein Name</label>
            <input id="ansprechpartner" name="ansprechpartner" value={daten.ansprechpartner} onChange={aendern} required disabled={laedt} placeholder="Vor- und Nachname" />
          </div>
        </div>
        <div className={styles.reihe}>
          <div className={styles.feld}>
            <label htmlFor="email">E-Mail</label>
            <input type="email" id="email" name="email" value={daten.email} onChange={aendern} required disabled={laedt} placeholder="name@firma.de" />
          </div>
          <div className={styles.feld}>
            <label htmlFor="telefon">Telefon <span className={styles.optional}>optional</span></label>
            <input type="tel" id="telefon" name="telefon" value={daten.telefon} onChange={aendern} disabled={laedt} placeholder="+49 …" />
          </div>
        </div>
      </fieldset>

      <div className={styles.aktionen}>
        <button type="submit" disabled={laedt} className={styles.btnNavy}>
          {laedt ? 'Wird gesendet …' : 'Interesse senden →'}
        </button>
        <Link href={`/anzeige/${anzeigenId}`} className={styles.zurueck}>Zurück zum Gesuch</Link>
      </div>

      <p className={styles.datenschutz}>
        Mit dem Absenden verarbeiten wir deine Angaben, um dich mit dem suchenden Unternehmen in Kontakt zu bringen.
        Mehr dazu in der <Link href="/datenschutz">Datenschutzerklärung</Link>.
      </p>
    </form>
  )
}
