import { GRUPPEN, STAND_TEXT, mitbringen } from '@/lib/mitbringen'
import styles from './Mitbringen.module.css'

/** „Was wir mitbringen“ mit Vorbereitungs-Check (Selbstauskunft des Suchenden). */
export default function Mitbringen({ brancheKey, index }: { brancheKey: string; index: number }) {
  const punkte = mitbringen(brancheKey, index)
  if (!punkte.length) return null
  const fertig = punkte.filter(p => p[2] === 'f').length

  return (
    <section className={styles.box} aria-labelledby="mitbringen-titel">
      <div className={styles.kopf}>
        <div>
          <span className={styles.label}>Selbstauskunft</span>
          <h2 id="mitbringen-titel">Was wir mitbringen</h2>
          <p>Bevor du dich meldest, siehst du, wie gut wir vorbereitet sind.</p>
        </div>
        <div className={styles.check} aria-label={`Vorbereitungs-Check: ${fertig} von ${punkte.length} Punkten fertig`}>
          <strong>
            {fertig}
            <span>/{punkte.length}</span>
          </strong>
          <small>Vorbereitungs-Check</small>
          <div className={styles.balken}>
            <i style={{ width: `${(fertig / punkte.length) * 100}%` }} />
          </div>
        </div>
      </div>
      <ul className={styles.liste}>
        {punkte.map(([g, text, stand]) => (
          <li key={g} className={styles.punkt}>
            <span className={`${styles.stand} ${styles['s' + stand]}`}>{STAND_TEXT[stand]}</span>
            <h3>{GRUPPEN[g].titel}</h3>
            <em>„{GRUPPEN[g].frage}“</em>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <p className={styles.fuss}>
        Diese Angaben macht der Suchende selbst. Wir sprechen sie im Vorgespräch durch, bevor die Anzeige online geht.
      </p>
    </section>
  )
}
