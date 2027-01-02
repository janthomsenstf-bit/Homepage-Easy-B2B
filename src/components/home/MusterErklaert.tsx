import MusterAuswahl from './MusterAuswahl'
import { MUSTER_ERKLAERUNGEN } from '@/lib/ideen'
import styles from './Bereiche.module.css'

/** Startseite, Bereich 3: je Kooperationsart eine Musteranzeige, darunter die nummerierten Erklärungen. */
export default function MusterErklaert() {
  return (
    <div className={styles.muster}>
      <MusterAuswahl erklaert />
      <h3 className={styles.zwischen}>Was diese Anzeigen gut macht</h3>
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
