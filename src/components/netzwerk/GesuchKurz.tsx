import { antwortenListe, bedingungenAus, type Fragebogen } from '@/lib/kategorien'
import styles from './Netzwerk.module.css'

/** Anonyme Kurzfassung eines Gesuchs, ohne Firma, Standort und Kontakt. */
export default function GesuchKurz({ g }: {
  g: { anzeigenId: string; ziel: string; beschreibung: string; mustHaves?: string | null; fragebogen: Fragebogen | null }
}) {
  const bedingungen = bedingungenAus(g.mustHaves)
  return (
    <section className={styles.box}>
      <p className={styles.leise}>Gesuch {g.anzeigenId}</p>
      <h2>{g.ziel}</h2>
      <p className={styles.text}>{g.beschreibung}</p>
      {bedingungen.length > 0 && (
        <div className={styles.feld}>
          <h3>Das soll der Partner mitbringen</h3>
          <ul style={{ paddingLeft: 20, marginTop: 6, lineHeight: 1.6 }}>{bedingungen.map(b => <li key={b}>{b}</li>)}</ul>
        </div>
      )}
      {g.fragebogen && antwortenListe(g.fragebogen, true).map(x => (
        <div key={x.key} className={styles.feld}>
          <h3>{x.label}</h3>
          <p className={styles.text}>{x.antwort}</p>
        </div>
      ))}
    </section>
  )
}
