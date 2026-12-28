'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import styles from './GesuchStart.module.css'

const ARTEN = ['lieferant', 'kunden', 'kooperation', 'vertrieb']

const SCHRITTE = [
  { titel: 'Konto anlegen', text: 'Firmenname, Ansprechpartner, E-Mail. Danach bestätigst du deine Adresse über einen Link.' },
  { titel: 'Gesuch beschreiben', text: 'In Ruhe und in deinen Worten. Du kannst zwischendurch speichern und später weitermachen.' },
  { titel: 'Einreichen', text: 'Wir lesen dein Gesuch innerhalb von 48 Stunden und melden uns, falls etwas fehlt.' },
]

const WARUM = [
  'Rückfragen von uns beantwortest du direkt an deinem Gesuch.',
  'Du kannst dein Gesuch jederzeit ändern, verlängern oder beenden.',
  'Du siehst, wer sich meldet, und entscheidest selbst über den Kontakt.',
]

/** Startpunkt „Gesuch aufgeben“: Gesuche gibt es nur mit Konto. */
export default function GesuchStart() {
  const { status } = useSession()
  const router = useRouter()
  const [weiter, setWeiter] = useState('/anfrage-einreichen')
  const [fehler, setFehler] = useState('')
  const gestartet = useRef(false)

  useEffect(() => {
    setWeiter(window.location.pathname + window.location.search)
  }, [])

  // Angemeldet: Entwurf mit der Vorauswahl aus der Startseite anlegen und in den Editor wechseln.
  useEffect(() => {
    if (status !== 'authenticated' || gestartet.current) return
    gestartet.current = true
    const p = new URLSearchParams(window.location.search)
    const art = p.get('art') ?? ''
    const richtung = p.get('richtung') ?? ''
    const gesucht = (p.get('gesucht') ?? '').slice(0, 80)
    fetch('/api/meine-anzeigen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        art: ARTEN.includes(art) ? art : undefined,
        richtung: richtung === 'de_dk' || richtung === 'dk_de' ? richtung : undefined,
        beschreibung: gesucht ? `Wir suchen: ${gesucht}. ` : undefined,
      }),
    })
      .then(async res => {
        const daten = await res.json()
        if (!res.ok) throw new Error(daten.error)
        router.replace(`/mein-bereich/anzeige/${daten.id}`)
      })
      .catch((e: Error) => setFehler(e.message || 'Das Gesuch konnte nicht angelegt werden.'))
  }, [status, router])

  if (status === 'loading' || (status === 'authenticated' && !fehler)) {
    return <div className={styles.karte}><p className={styles.laden}>Dein Gesuch wird vorbereitet …</p></div>
  }

  if (fehler) {
    return (
      <div className={styles.karte}>
        <p className={styles.fehler}>{fehler}</p>
        <Link href="/mein-bereich" className={styles.btnNavy}>Zu Mein Easy B2B →</Link>
      </div>
    )
  }

  const anmelden = `/login?weiter=${encodeURIComponent(weiter)}`

  return (
    <div className={styles.karte}>
      <span className={styles.label}>So geht es</span>
      <h2 className={styles.titel}>Dein Gesuch legst du in deinem <em>eigenen Bereich</em> an.</h2>
      <ol className={styles.schritte}>
        {SCHRITTE.map((s, i) => (
          <li key={s.titel}>
            <span className={styles.nr}>{String(i + 1).padStart(2, '0')}</span>
            <div>
              <strong>{s.titel}</strong>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.knoepfe}>
        <Link href="/registrieren" className={styles.btnNavy}>Kostenloses Konto anlegen →</Link>
        <Link href={anmelden} className={styles.btnLight}>Ich habe schon ein Konto</Link>
      </div>

      <div className={styles.warum}>
        <span className={styles.label}>Warum ein Konto?</span>
        <ul>
          {WARUM.map(w => <li key={w}>{w}</li>)}
        </ul>
        <p className={styles.klein}>
          Das Konto ist kostenlos. Deine Kontaktdaten bleiben bei uns und erscheinen nicht im Gesuch.
        </p>
      </div>
    </div>
  )
}
