'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FrageFeld } from '@/components/fragen/GesuchFragen'
import {
  GEMEINSAM_INTERESSENT_NACH, GEMEINSAM_INTERESSENT_VOR, findeKategorie,
  type Frage, type KategorieKey,
} from '@/lib/kategorien'
import styles from './InteresseForm.module.css'

interface InteresseFormProps {
  anfrageId: string
  anzeigenId: string
  /** Kategorie des Gesuchs. Ältere Gesuche haben keine, dann gelten nur die gemeinsamen Fragen. */
  kategorie?: KategorieKey | null
  bedingungen?: string[]
  /** Nur ansehen: Es wird nichts gesendet. */
  vorschau?: boolean
}

const WAHL = ['Ja', 'Teilweise', 'Nein']

export default function InteresseForm({ anfrageId, anzeigenId, kategorie = null, bedingungen = [], vorschau = false }: InteresseFormProps) {
  const [daten, setDaten] = useState({
    firmenname: '', ansprechpartner: '', email: '', telefon: '',
  })
  const [antworten, setAntworten] = useState<Record<string, string>>({})
  const [erfuellt, setErfuellt] = useState<Record<number, { wahl: string; beleg: string }>>({})
  const [laedt, setLaedt] = useState(false)
  const [fehler, setFehler] = useState<string | null>(null)
  const [fertig, setFertig] = useState(false)

  const aendern = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setDaten(d => ({ ...d, [name]: value }))
  }

  const antworte = (key: string, wert: string) => setAntworten(a => ({ ...a, [key]: wert }))
  const bedingung = (i: number, teil: Partial<{ wahl: string; beleg: string }>) =>
    setErfuellt(e => ({ ...e, [i]: { ...(e[i] ?? { wahl: '', beleg: '' }), ...teil } }))

  const eigene = findeKategorie(kategorie)

  const alsText = (fragen: Frage[]) => fragen
    .filter(f => antworten[f.key]?.trim())
    .map(f => `${f.label}\n${antworten[f.key].trim()}`)

  const absenden = async (e: React.FormEvent) => {
    e.preventDefault()
    if (vorschau) return
    setFehler(null)
    setLaedt(true)
    const nachricht = [
      ...alsText(GEMEINSAM_INTERESSENT_VOR),
      ...bedingungen.map((b, i) => {
        const e = erfuellt[i]
        return `Bedingung: ${b}\n${e?.wahl ?? ''}${e?.beleg.trim() ? `. ${e.beleg.trim()}` : ''}`
      }),
      ...alsText(eigene?.interessent ?? []),
      ...alsText(GEMEINSAM_INTERESSENT_NACH),
    ].join('\n\n')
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

  const feld = (f: Frage) => (
    <FrageFeld key={f.key} frage={f} wert={antworten[f.key] ?? ''} onChange={antworte} deaktiviert={laedt} pflicht />
  )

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
        <legend className={styles.label}>Eure Zusammenarbeit</legend>
        <div>{GEMEINSAM_INTERESSENT_VOR.map(feld)}</div>
      </fieldset>

      {bedingungen.length > 0 && (
        <fieldset className={styles.teil}>
          <legend className={styles.label}>Was sich das Unternehmen wünscht</legend>
          <p className={styles.hinweis}>Ehrlich ist besser als perfekt. „Teilweise“ ist oft ein guter Start fürs Gespräch.</p>
          {bedingungen.map((b, i) => (
            <div key={i} className={styles.bedingung} role="group" aria-label={b}>
              <strong>{b}</strong>
              <div className={styles.wahl}>
                {WAHL.map(w => (
                  <label key={w} className={erfuellt[i]?.wahl === w ? styles.wahlAn : ''}>
                    <input type="radio" name={`bedingung-${i}`} value={w} required
                      checked={erfuellt[i]?.wahl === w} onChange={() => bedingung(i, { wahl: w })} disabled={laedt} />
                    {w}
                  </label>
                ))}
              </div>
              <input value={erfuellt[i]?.beleg ?? ''} onChange={e => bedingung(i, { beleg: e.target.value })}
                maxLength={400} disabled={laedt} aria-label={`Woran sieht man das? ${b}`} placeholder="Woran sieht man das? (freiwillig)" />
            </div>
          ))}
        </fieldset>
      )}

      {eigene && (
        <fieldset className={styles.teil}>
          <legend className={styles.label}>{eigene.key === 'anderes' ? 'Zum Vorhaben' : `Zur ${eigene.titel}`}</legend>
          <div>{eigene.interessent.map(feld)}</div>
        </fieldset>
      )}

      <fieldset className={styles.teil}>
        <legend className={styles.label}>So könnte es losgehen</legend>
        <div>{GEMEINSAM_INTERESSENT_NACH.map(feld)}</div>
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
