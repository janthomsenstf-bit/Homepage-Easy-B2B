'use client'

import Link from 'next/link'
import { useState } from 'react'
import styles from './KiPruefen.module.css'
import { FRAGEN, type KiErgebnis } from '@/lib/kiPruefungTypen'
import type { Fragebogen } from '@/lib/kategorien'

type Entwurf = {
  art: string; richtung: string; ziel: string; beschreibung: string
  motivation: string; mustHaves: string; niceToHaves: string; reifegrad: string
  fragebogen: Fragebogen | null
}

type Props = {
  anzeigeId: string
  entwurf: Entwurf
  deaktiviert?: boolean
  onUebernehmen: (feld: 'ziel' | 'beschreibung', text: string) => void
}

const BEWERTUNG_TEXT = { klar: 'Klar', duenn: 'Noch vage', fehlt: 'Fehlt' } as const

export default function KiPruefen({ anzeigeId, entwurf, deaktiviert, onUebernehmen }: Props) {
  const [laeuft, setLaeuft] = useState(false)
  const [fehler, setFehler] = useState('')
  const [ergebnis, setErgebnis] = useState<(KiErgebnis & { verbleibend: number }) | null>(null)
  const [uebernommen, setUebernommen] = useState<{ ziel?: boolean; beschreibung?: boolean }>({})

  const leer = !entwurf.ziel.trim() && !entwurf.beschreibung.trim()

  async function pruefen() {
    setLaeuft(true)
    setFehler('')
    try {
      const res = await fetch(`/api/meine-anzeigen/${anzeigeId}/ki-pruefen`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entwurf),
      })
      const d = await res.json()
      if (!res.ok) {
        setFehler(d.error || 'Die KI-Prüfung hat gerade nicht geklappt.')
        if (d.verbleibend === 0 && ergebnis) setErgebnis({ ...ergebnis, verbleibend: 0 })
        return
      }
      setErgebnis(d)
      setUebernommen({})
    } catch {
      setFehler('Wir konnten dich nicht erreichen. Bitte prüf deine Verbindung.')
    } finally {
      setLaeuft(false)
    }
  }

  function uebernehmen(feld: 'ziel' | 'beschreibung') {
    if (!ergebnis) return
    onUebernehmen(feld, feld === 'ziel' ? ergebnis.vorschlagZiel : ergebnis.vorschlagBeschreibung)
    setUebernommen(u => ({ ...u, [feld]: true }))
  }

  const keineMehr = ergebnis?.verbleibend === 0

  return (
    <div className={styles.box}>
      <div className={styles.kopf}>
        <div>
          <div className={styles.titel}>
            <span className={styles.kiMarke}>KI</span> Ganzes Gesuch mit KI prüfen
          </div>
          <p className={styles.lead}>
            Optional. Die KI schaut, ob dein Entwurf die wichtigsten Fragen beantwortet, und schlägt eine
            klarere Formulierung vor. Du entscheidest, was du übernimmst. Vor der Veröffentlichung
            prüfen wir jedes Gesuch persönlich.
          </p>
        </div>
        <button
          type="button"
          className={styles.knopf}
          onClick={pruefen}
          disabled={deaktiviert || laeuft || leer || keineMehr}
        >
          {laeuft ? 'KI prüft …' : ergebnis ? 'Erneut prüfen' : 'Mit KI prüfen'}
        </button>
      </div>

      {leer && !ergebnis && (
        <p className={styles.klein}>Schreib zuerst dein Ziel oder eine kurze Beschreibung.</p>
      )}

      {fehler && <div className={styles.fehler}>{fehler}</div>}

      {ergebnis && (
        <div className={styles.ergebnis} aria-live="polite">
          <div className={styles.kennzeichnung}>
            KI-Vorschlag · automatisch erstellt, bitte selbst prüfen
          </div>

          <ul className={styles.fragen}>
            {FRAGEN.map(f => {
              const e = ergebnis.fragen.find(x => x.key === f.key)
              const b = e?.bewertung ?? 'fehlt'
              return (
                <li key={f.key} className={styles.frage}>
                  <span className={`${styles.punkt} ${styles[b]}`} aria-hidden />
                  <div>
                    <div className={styles.frageZeile}>
                      <strong>{f.label}</strong>
                      <span className={`${styles.marke} ${styles[b]}`}>{BEWERTUNG_TEXT[b]}</span>
                    </div>
                    {e?.hinweis && <div className={styles.frageHinweis}>{e.hinweis}</div>}
                  </div>
                </li>
              )
            })}
          </ul>

          {ergebnis.rueckfragen.length > 0 && (
            <div className={styles.block}>
              <div className={styles.blockTitel}>Das solltest du noch beantworten</div>
              <ul className={styles.rueckfragen}>
                {ergebnis.rueckfragen.map((q, i) => <li key={i}>{q}</li>)}
              </ul>
            </div>
          )}

          {ergebnis.vorschlagZiel && (
            <div className={styles.block}>
              <div className={styles.blockTitel}>Vorschlag für dein Ziel</div>
              <div className={styles.vorschlag}>{ergebnis.vorschlagZiel}</div>
              <button type="button" className={styles.uebernehmen}
                onClick={() => uebernehmen('ziel')} disabled={deaktiviert || uebernommen.ziel}>
                {uebernommen.ziel ? 'Übernommen ✓' : 'In „Ziel“ übernehmen'}
              </button>
            </div>
          )}

          {ergebnis.vorschlagBeschreibung && (
            <div className={styles.block}>
              <div className={styles.blockTitel}>Vorschlag für deine Beschreibung</div>
              <div className={styles.vorschlag}>{ergebnis.vorschlagBeschreibung}</div>
              <button type="button" className={styles.uebernehmen}
                onClick={() => uebernehmen('beschreibung')} disabled={deaktiviert || uebernommen.beschreibung}>
                {uebernommen.beschreibung ? 'Übernommen ✓' : 'In „Beschreibung“ übernehmen'}
              </button>
            </div>
          )}

          <p className={styles.klein}>
            Platzhalter in [eckigen Klammern] ersetzt du bitte selbst.
            {' '}{ergebnis.verbleibend > 0
              ? `Du kannst dieses Gesuch noch ${ergebnis.verbleibend}-mal prüfen lassen.`
              : 'Die KI-Prüfungen für dieses Gesuch sind aufgebraucht.'}
          </p>
        </div>
      )}

      <p className={styles.datenschutz}>
        Für beide KI-Prüfungen, einzelne Antwort oder ganzes Gesuch, senden wir deine Kategorie und deine Antworten zur Zusammenarbeit an unseren KI-Dienstleister
        (Anthropic). Kontaktdaten und Firmenname werden nicht übermittelt. Mehr dazu in der{' '}
        <Link href="/datenschutz" target="_blank">Datenschutzerklärung</Link>.
      </p>
    </div>
  )
}
