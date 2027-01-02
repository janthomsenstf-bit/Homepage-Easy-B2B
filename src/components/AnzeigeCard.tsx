import Link from 'next/link'
import Icon from '@/components/ui/Icon'
import { KATEGORIE_LOOK } from '@/lib/kategorieFarben'
import type { KategorieKey } from '@/lib/kategorien'
import styles from './AnzeigeCard.module.css'

interface AnzeigeCardProps {
  id: string
  richtung: string
  titel?: string
  branche: string
  beschreibung: string
  reifegrad: string
  /** 0 bis 3, für die Balkenanzeige; -1 blendet sie aus */
  reifeStufe?: number
  gueltigBis: string
  /** Kooperationsart: farbiger Streifen mit Icon oben auf der Karte. Ohne Angabe bleibt die Karte neutral. */
  kategorie?: KategorieKey | null
}

export default function AnzeigeCard({
  id,
  richtung,
  titel,
  branche,
  beschreibung,
  reifegrad,
  reifeStufe = -1,
  gueltigBis,
  kategorie,
}: AnzeigeCardProps) {
  const datum = new Date(gueltigBis)
  const bis = Number.isNaN(datum.getTime())
    ? null
    : new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(datum)

  const look = kategorie ? KATEGORIE_LOOK[kategorie] : null

  return (
    <article className={styles.card}>
      {look && (
        <p className={styles.art} style={{ background: look.farbe }}>
          <Icon name={look.icon} groesse={24} />{look.kurz}
        </p>
      )}
      <div className={styles.chips}>
        <span className={styles.dir}>{richtung}</span>
        {branche && <span className={styles.chip}>{branche}</span>}
        <span className={styles.ref}>{id}</span>
      </div>

      <h3 className={styles.titel}>
        <Link href={`/anzeige/${id}`} className={styles.karteLink}>
          {titel || 'Gesuch ansehen'}
        </Link>
      </h3>
      <p className={styles.text}>{beschreibung}</p>

      <div className={styles.meta}>
        <div>
          <span className={styles.label}>Selbsteinschätzung</span>
          {reifeStufe >= 0 && (
            <span className={styles.bars} aria-hidden="true">
              {[0, 1, 2, 3].map(i => (
                <span key={i} className={i <= reifeStufe ? styles.barOn : ''} />
              ))}
            </span>
          )}
          <strong>{reifegrad}</strong>
        </div>
        {bis && (
          <div className={styles.right}>
            <span className={styles.label}>Gültig bis</span>
            <strong>{bis}</strong>
          </div>
        )}
      </div>

      <div className={styles.actions}>
        <Link href={`/anzeige/${id}`} className={styles.detail}>
          Ganzes Gesuch lesen
        </Link>
        <Link href={`/interesse/${id}`} className={styles.cta}>
          Ich interessiere mich →
        </Link>
      </div>
    </article>
  )
}
