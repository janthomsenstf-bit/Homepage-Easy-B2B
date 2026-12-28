'use client'

import { useState } from 'react'
import Link from 'next/link'
import { IDEEN_BRANCHEN } from '@/lib/ideen'
import styles from './Bereiche.module.css'

/** Startseite, Bereich 2: Branchen-Menü mit Beispielgesuchen zum Stöbern. */
export default function IdeenFinden() {
  const [aktiv, setAktiv] = useState(IDEEN_BRANCHEN[0].key)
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
      </div>

      <div
        id="ideen-karten"
        role="tabpanel"
        aria-labelledby={`branche-${branche.key}`}
        key={branche.key}
        className={styles.ideenPanel}
      >
        <ul className={styles.karten}>
          {branche.beispiele.map(b => (
            <li key={b.titel}>
              <details className={styles.karte}>
                <summary>
                  <span className={styles.karteLabel}>Beispiel</span>
                  <strong>{b.titel}</strong>
                  <span className={styles.karteMehr} aria-hidden="true">+</span>
                </summary>
                <dl>
                  <dt>Wer wir sind</dt>
                  <dd>{b.wer}</dd>
                  <dt>Wen wir suchen</dt>
                  <dd>{b.wen}</dd>
                  <dt>Ziel</dt>
                  <dd>{b.ziel}</dd>
                </dl>
              </details>
            </li>
          ))}
        </ul>

        <aside className={styles.gedanke}>
          <span>Der Gedanke dahinter</span>
          <p>{branche.gedanke}</p>
        </aside>
      </div>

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
