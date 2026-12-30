import Link from 'next/link'
import BeispielCover from './BeispielCover'
import type { BeispielMitBranche } from '@/lib/ideen'
import styles from './BeispielKachel.module.css'

/** Kachel im Magazin-Look: Titelbild, Kategorie, Titel, kurzer Text, „Mehr lesen“. */
export default function BeispielKachel({ b }: { b: BeispielMitBranche }) {
  const nr = b.branche.beispiele.findIndex(x => x.titel === b.titel)
  return (
    <article className={styles.kachel}>
      <Link href={`/ideen/${b.slug}`} className={styles.bildLink} tabIndex={-1}>
        <BeispielCover titel={b.titel} brancheKey={b.branche.key} emoji={b.branche.emoji} umgekehrt={nr % 3 === 1} />
      </Link>
      <div className={styles.koerper}>
        <span className={styles.kategorie}>{b.branche.label}</span>
        <h3>{b.titel}</h3>
        <p>{b.ziel}</p>
        <Link href={`/ideen/${b.slug}`} className={styles.mehr}>
          Mehr lesen →
        </Link>
      </div>
    </article>
  )
}
