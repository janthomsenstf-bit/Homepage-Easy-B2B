import Link from 'next/link'
import InteresseForm from '@/components/InteresseForm'
import { RichtungFlaggen } from '@/components/ui/Flagge'
import type { KategorieKey } from '@/lib/kategorien'
import styles from './AnzeigeAnsicht.module.css'

type Props = {
  anfrageId: string
  anzeigenId: string
  richtung: string
  branche: string
  artLabel: string
  ziel: string
  kategorie: KategorieKey | null
  bedingungen: string[]
}

const ABLAUF = [
  { titel: 'Du schreibst uns', text: 'was du einbringst und wie euer erster gemeinsamer Schritt aussähe' },
  { titel: 'Kurze Prüfung', text: 'Firma, E-Mail und Telefon, damit beide Seiten sicher sind' },
  { titel: 'Vorstellung', text: 'wenn es passt, stellen wir dich dem suchenden Unternehmen vor' },
  { titel: 'Ja + Ja', text: 'erst wenn beide zustimmen, gibt es Kontaktdaten' },
]

export default function InteresseSeite({ anfrageId, anzeigenId, richtung, branche, artLabel, ziel, kategorie, bedingungen }: Props) {
  const richtungText = richtung === 'de_dk' ? 'DE → DK' : 'DK → DE'
  return (
    <main>
      <section className={styles.head}>
        <div className={styles.inner}>
          <Link href={`/anzeige/${anzeigenId}`} className={styles.back}>← Zurück zum Gesuch</Link>
          <div className={styles.chips}>
            <span className={styles.chip}><RichtungFlaggen richtung={richtungText} /> {richtungText}</span>
            {branche && <span className={styles.chip}>{branche}</span>}
            {artLabel && <span className={styles.chip}>{artLabel}</span>}
            <span className={styles.chip}>Gesuch {anzeigenId}</span>
          </div>
          <h1 className={styles.title}>Passt ihr zusammen? <em>Erzähl uns, warum.</em></h1>
          {ziel && <p className={styles.sub}>Zum Gesuch: „{ziel}“</p>}
        </div>
      </section>

      <section className={styles.body}>
        <div className={`${styles.inner} ${styles.layout}`}>
          <InteresseForm anfrageId={anfrageId} anzeigenId={anzeigenId} kategorie={kategorie} bedingungen={bedingungen} />

          <aside className={styles.aside}>
            <div className={styles.box}>
              <span className={styles.boxLabel}>Kein Bewerbungsschreiben</span>
              <p>Ein paar ehrliche Sätze reichen. Konkret hilft mehr als schön formuliert.</p>
            </div>
            <div className={styles.box}>
              <span className={styles.boxLabel}>So geht es weiter</span>
              <ol className={styles.ablauf}>
                {ABLAUF.map(s => (
                  <li key={s.titel}><strong>{s.titel}</strong><span>{s.text}</span></li>
                ))}
              </ol>
            </div>
            <div className={styles.box}>
              <span className={styles.boxLabel}>Für dich kostenlos</span>
              <p>Interesse zu bekunden kostet nichts und verpflichtet dich zu nichts.</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
