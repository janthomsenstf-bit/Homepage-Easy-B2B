import { RichtungFlaggen } from '@/components/ui/Flagge'
import { ABGELAUFENE_BEISPIELE } from '@/lib/ideen'
import styles from './AbgelaufeneBeispiele.module.css'

/** Abgelaufene, erfundene Beispielgesuche: zeigen, was man suchen kann. */
export default function AbgelaufeneBeispiele({ anzahl }: { anzahl?: number }) {
  const liste = anzahl ? ABGELAUFENE_BEISPIELE.slice(0, anzahl) : ABGELAUFENE_BEISPIELE
  return (
    <ul className={styles.liste}>
      {liste.map(b => (
        <li key={b.titel} className={styles.karte}>
          <div className={styles.chips}>
            <span className={styles.status}>Abgelaufen · Beispiel</span>
            <span className={styles.chip}>
              <RichtungFlaggen richtung={b.richtung} /> {b.richtung}
            </span>
            <span className={styles.chip}>{b.branche}</span>
          </div>
          <h3>{b.titel}</h3>
          <p>{b.text}</p>
        </li>
      ))}
    </ul>
  )
}
