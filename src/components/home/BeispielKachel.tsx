import Link from 'next/link'
import BeispielCover from './BeispielCover'
import type { BeispielMitBranche } from '@/lib/ideen'
import { mitbringen } from '@/lib/mitbringen'
import styles from './BeispielKachel.module.css'

/** Kachel im Magazin-Look: Titelbild, Kategorie, Titel, kurzer Text, „Mehr lesen“. */
export default function BeispielKachel({ b }: { b: BeispielMitBranche }) {
  const nr = b.branche.beispiele.findIndex(x => x.titel === b.titel)
  const punkte = mitbringen(b.branche.key, nr)
  const fertig = punkte.filter(p => p[2] === 'f').length
  return (
    <article className={styles.kachel}>
      <Link href={`/ideen/${b.slug}`} className={styles.bildLink} tabIndex={-1}>
        <BeispielCover titel={b.titel} brancheKey={b.branche.key} />
      </Link>
      <div className={styles.koerper}>
        <div className={styles.zeile}>
          <span className={styles.kategorie}>{b.branche.label}</span>
          {punkte.length > 0 && (
            <span className={styles.check} title="Vorbereitungs-Check (Selbstauskunft)">
              ✓ {fertig}/{punkte.length} vorbereitet
            </span>
          )}
        </div>
        <h3>{b.titel}</h3>
        <p>{b.ziel}</p>
        <Link href={`/ideen/${b.slug}`} className={styles.mehr}>
          Mehr lesen →
        </Link>
      </div>
    </article>
  )
}
