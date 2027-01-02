'use client'

import { useState, type CSSProperties } from 'react'
import MusterAnzeige from '@/components/anzeige/MusterAnzeige'
import Icon from '@/components/ui/Icon'
import { KATEGORIE_LOOK } from '@/lib/kategorieFarben'
import { MUSTER_ANZEIGEN } from '@/lib/musteranzeigen'
import styles from './MusterAuswahl.module.css'

/** Menü mit allen Kooperationsarten, darunter die passende Musteranzeige. */
export default function MusterAuswahl({ erklaert = false }: { erklaert?: boolean }) {
  const [art, setArt] = useState(MUSTER_ANZEIGEN[0].kategorie)
  const m = MUSTER_ANZEIGEN.find(x => x.kategorie === art) ?? MUSTER_ANZEIGEN[0]
  return (
    <>
      <div role="group" aria-label="Musteranzeige nach Art der Kooperation auswählen">
        <p className={styles.frage}>Welche Art von Kooperation interessiert dich?</p>
        <div className={styles.menue}>
          {MUSTER_ANZEIGEN.map(({ kategorie }) => {
            const look = KATEGORIE_LOOK[kategorie]
            return (
              <button
                key={kategorie} type="button" aria-pressed={kategorie === art} onClick={() => setArt(kategorie)}
                className={styles.knopf} style={{ '--art': look.farbe } as CSSProperties}
              >
                <Icon name={look.icon} groesse={20} />{look.kurz}
              </button>
            )
          })}
        </div>
      </div>
      <MusterAnzeige key={m.kategorie} m={m} erklaert={erklaert} />
    </>
  )
}
