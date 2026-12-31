'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ALLE_BEISPIELE, IDEEN_BRANCHEN } from '@/lib/ideen'
import { KEINE_KOOPERATION } from '@/lib/content'
import BeispielKachel from './BeispielKachel'
import styles from './Bereiche.module.css'
import k from './BeispielKachel.module.css'

/** Startseite, Bereich 2: Branchen-Menü mit Beispielgesuchen zum Stöbern. */
const NICHT_KEY = 'nicht'

export default function IdeenFinden() {
  const [aktiv, setAktiv] = useState(IDEEN_BRANCHEN[0].key)
  const nicht = aktiv === NICHT_KEY
  const branche = IDEEN_BRANCHEN.find(b => b.key === aktiv) ?? IDEEN_BRANCHEN[0]

  return (
    <div className={styles.ideen}>
      <div className={styles.branchen} role="tablist" aria-label="Branche wählen">
        {IDEEN_BRANCHEN.map(b => (
          <button
            key={b.key}
            type="button"
            role="tab"
            id={`branche-${b.key}`}
            aria-selected={aktiv === b.key}
            aria-controls="ideen-karten"
            className={`${styles.branche} ${aktiv === b.key ? styles.brancheAktiv : ''}`}
            onClick={() => setAktiv(b.key)}
          >
            <span aria-hidden="true">{b.emoji}</span>
            {b.label}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          id={`branche-${NICHT_KEY}`}
          aria-selected={nicht}
          aria-controls="ideen-karten"
          className={`${styles.branche} ${styles.brancheNicht} ${nicht ? styles.brancheAktiv : ''}`}
          onClick={() => setAktiv(NICHT_KEY)}
        >
          <span aria-hidden="true">🚫</span>
          Was wir nicht machen
        </button>
      </div>

      {nicht ? (
        <div id="ideen-karten" role="tabpanel" aria-labelledby={`branche-${NICHT_KEY}`} className={styles.ideenPanel}>
          <div className={styles.nicht}>
            <div className={styles.nichtKopf}>
              <span className={styles.nichtLabel}>Kooperation statt Verkauf</span>
              <p>
                Hier wird nichts direkt verkauft, weder Produkte noch Leistungen. Gesuche, die eigentlich ein Angebot sind,
                nehmen wir nicht auf. Ein paar Beispiele, und wie es stattdessen passen würde:
              </p>
            </div>
            <ul>
              {KEINE_KOOPERATION.map(x => (
                <li key={x.nein}>
                  <span className={styles.nichtNein}>✕ {x.nein}</span>
                  <span className={styles.nichtJa}>✓ Passt: {x.sondern}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
      <div
        id="ideen-karten"
        role="tabpanel"
        aria-labelledby={`branche-${branche.key}`}
        key={branche.key}
        className={styles.ideenPanel}
      >
        <ul className={k.raster}>
          {ALLE_BEISPIELE.filter(b => b.branche.key === branche.key).map(b => (
            <li key={b.slug} style={{ display: 'flex' }}>
              <BeispielKachel b={b} />
            </li>
          ))}
        </ul>

        <aside className={styles.gedanke}>
          <span>Der Gedanke dahinter</span>
          <p>{branche.gedanke}</p>
        </aside>
      </div>
      )}

      <div className={styles.ideenFuss}>
        <p>
          Alle Beispiele sind erfunden und gelten in beide Richtungen. Hat dich eins auf eine Idee gebracht?
        </p>
        <Link href="/anfrage-einreichen" className={styles.btnNavy}>
          Daraus ein eigenes Gesuch machen →
        </Link>
        <Link href="/marktplatz" className={styles.linkPfeil}>
          Aktuelle Gesuche ansehen →
        </Link>
      </div>
    </div>
  )
}
