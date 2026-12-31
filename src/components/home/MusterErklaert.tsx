import MusterAnzeige from '@/components/anzeige/MusterAnzeige'
import { MUSTER_ERKLAERUNGEN } from '@/lib/ideen'
import styles from './Bereiche.module.css'

/** Startseite, Bereich 3: die Musteranzeige, darunter die nummerierten Erklärungen. */
export default function MusterErklaert() {
  return (
    <div className={styles.muster}>
      <MusterAnzeige erklaert />
      <h3 className={styles.zwischen}>Was diese Anzeige gut macht</h3>
      <ol className={styles.erklaerungen}>
        {MUSTER_ERKLAERUNGEN.map(e => (
          <li key={e.nr}>
            <span className={styles.punkt} aria-hidden="true">{e.nr}</span>
            <div>
              <strong>{e.titel}</strong>
              <p>{e.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
