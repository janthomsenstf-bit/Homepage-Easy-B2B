import { IDEEN_BRANCHEN } from '@/lib/ideen'
import styles from './BeispielKachel.module.css'

/** Pfad der gezeichneten Szene zu einem Beispiel (public/szenen/<branche>-<nr>.svg). */
export function szenenPfad(brancheKey: string, titel: string) {
  const branche = IDEEN_BRANCHEN.find(b => b.key === brancheKey)
  const i = branche ? branche.beispiele.findIndex(b => b.titel === titel) : -1
  return `/szenen/${brancheKey}-${Math.max(i, 0)}.svg`
}

/**
 * Titelbild einer Beispiel-Kachel: eine gezeichnete Szene.
 * Links das Unternehmen bei der Arbeit, rechts der Partner, den es sucht; dazwischen die Grenze.
 */
export default function BeispielCover({
  titel, brancheKey, gross = false,
}: { titel: string; brancheKey: string; variante?: number; gross?: boolean }) {
  return (
    <div className={`${styles.cover} ${gross ? styles.coverGross : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={szenenPfad(brancheKey, titel)} alt="" className={styles.coverBild} loading={gross ? 'eager' : 'lazy'} />
    </div>
  )
}
