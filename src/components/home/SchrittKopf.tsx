import styles from './Schritte.module.css'

/** Kopf eines Schritts auf der Startseite: große Nummer, „Schritt x von y“, Überschrift. */
export default function SchrittKopf({
  nr, von, eyebrow, children,
}: { nr: number; von: number; eyebrow: string; children: React.ReactNode }) {
  return (
    <div className={styles.kopf}>
      <span className={styles.nr} aria-hidden="true">{String(nr).padStart(2, '0')}</span>
      <div>
        <p className={styles.eyebrow}>
          <span>Schritt {nr} von {von}</span> · {eyebrow}
        </p>
        <h2 className={styles.titel}>{children}</h2>
      </div>
    </div>
  )
}
