'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import AnzeigeCard from '@/components/AnzeigeCard'
import type { KategorieKey } from '@/lib/kategorien'
import AbgelaufeneBeispiele from '@/components/AbgelaufeneBeispiele'
import styles from './page.module.css'

interface Anfrage {
  id: string
  anzeigenId: string
  richtung: string
  ziel?: string | null
  branche: { name: string }
  beschreibung: string
  reifegrad: string
  gueltigBis: string
  kategorie?: KategorieKey | null
}

// Werte aus der Datenbank und ihre Anzeige
const RICHTUNGEN = [
  { value: 'dk_de', label: 'DK → DE', lang: 'Dänemark sucht in Deutschland' },
  { value: 'de_dk', label: 'DE → DK', lang: 'Deutschland sucht in Dänemark' },
]
const REIFE_LABEL: Record<string, string> = {
  idee: 'Erste Idee',
  konzept: 'Wir planen',
  bereit: 'Gut vorbereitet',
  sofort: 'Startklar',
}

export default function Marktplatz() {
  const [anfragen, setAnfragen] = useState<Anfrage[]>([])
  const [loading, setLoading] = useState(true)
  const [fehler, setFehler] = useState(false)

  const [richtung, setRichtung] = useState<string | null>(null)
  const [branche, setBranche] = useState<string | null>(null)
  const [reifegrad, setReifegrad] = useState<string | null>(null)

  useEffect(() => {
    // Die Schnittstelle liefert nur freigegebene, anonyme und noch gültige Gesuche.
    fetch('/api/anfragen')
      .then(r => {
        if (!r.ok) throw new Error()
        return r.json()
      })
      .then((data: Anfrage[]) => setAnfragen(Array.isArray(data) ? data : []))
      .catch(() => setFehler(true))
      .finally(() => setLoading(false))
  }, [])

  const gefiltert = anfragen.filter(a => {
    if (richtung && a.richtung !== richtung) return false
    if (branche && a.branche?.name !== branche) return false
    if (reifegrad && a.reifegrad !== reifegrad) return false
    return true
  })

  const branchen = Array.from(new Set(anfragen.map(a => a.branche?.name).filter(Boolean))).sort() as string[]
  const aktiveFilter = [richtung, branche, reifegrad].filter(Boolean).length
  const zuruecksetzen = () => {
    setRichtung(null)
    setBranche(null)
    setReifegrad(null)
  }

  return (
    <>
      <Nav />

      <main>
        {/* ── KOPF ── */}
        <section className={styles.head}>
          <div className={styles.inner}>
            <p className="eyebrow">— Marktplatz</p>
            <h1>
              Aktuelle Gesuche. <em>Persönlich geprüft.</em>
            </h1>
            <p className={styles.lead}>
              Hier stehen alle freigegebenen Gesuche, ohne Firmennamen und Kontaktdaten. Passt eins zu dir? Dann erklär kurz,
              warum. Für dich ist das kostenlos.
            </p>
          </div>
        </section>

        {/* ── FILTER ── */}
        <div className={styles.filterBar}>
          <div className={`${styles.inner} ${styles.filters}`}>
            <div className={styles.chipGroup} role="group" aria-label="Richtung">
              <button
                type="button"
                className={`${styles.chip} ${!richtung ? styles.chipOn : ''}`}
                aria-pressed={!richtung}
                onClick={() => setRichtung(null)}
              >
                Beide Richtungen
              </button>
              {RICHTUNGEN.map(r => (
                <button
                  key={r.value}
                  type="button"
                  title={r.lang}
                  className={`${styles.chip} ${richtung === r.value ? styles.chipOn : ''}`}
                  aria-pressed={richtung === r.value}
                  onClick={() => setRichtung(richtung === r.value ? null : r.value)}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <label className={styles.select}>
              <span>Branche</span>
              <select value={branche ?? ''} onChange={e => setBranche(e.target.value || null)} disabled={loading}>
                <option value="">Alle</option>
                {branchen.map(b => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.select}>
              <span>Wie weit</span>
              <select value={reifegrad ?? ''} onChange={e => setReifegrad(e.target.value || null)} disabled={loading}>
                <option value="">Alle</option>
                {Object.entries(REIFE_LABEL).map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </label>

            {aktiveFilter > 0 && (
              <button type="button" className={styles.reset} onClick={zuruecksetzen}>
                Filter zurücksetzen ({aktiveFilter})
              </button>
            )}
          </div>
        </div>

        {/* ── ERGEBNISSE ── */}
        <section className={styles.results}>
          <div className={styles.inner}>
            {loading ? (
              <p className={styles.count}>Gesuche werden geladen …</p>
            ) : fehler ? (
              <div className={styles.empty}>
                <h2>Die Gesuche lassen sich gerade nicht laden.</h2>
                <p>Bitte versuch es in ein paar Minuten noch einmal. Klappt es dann immer noch nicht, schreib uns kurz.</p>
                <div className={styles.emptyBtns}>
                  <button type="button" className={styles.btnNavy} onClick={() => window.location.reload()}>
                    Seite neu laden
                  </button>
                  <Link href="/kontakt" className={styles.btnLight}>
                    Kontakt
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <p className={styles.count}>
                  {gefiltert.length === 1 ? '1 Gesuch' : `${gefiltert.length} Gesuche`}
                  {aktiveFilter > 0 ? ' mit deinen Filtern' : ''}
                </p>

                {gefiltert.length > 0 ? (
                  <div className={styles.grid}>
                    {gefiltert.map(a => (
                      <AnzeigeCard
                        key={a.id}
                        id={a.anzeigenId}
                        richtung={RICHTUNGEN.find(r => r.value === a.richtung)?.label ?? a.richtung}
                        titel={a.ziel ?? undefined}
                        branche={a.branche?.name ?? ''}
                        beschreibung={a.beschreibung}
                        reifegrad={REIFE_LABEL[a.reifegrad] ?? a.reifegrad}
                        reifeStufe={Object.keys(REIFE_LABEL).indexOf(a.reifegrad)}
                        gueltigBis={a.gueltigBis}
                        kategorie={a.kategorie}
                      />
                    ))}
                  </div>
                ) : anfragen.length > 0 ? (
                  <div className={styles.empty}>
                    <h2>Kein Gesuch passt zu diesen Filtern.</h2>
                    <p>Probier eine andere Auswahl oder schau später wieder vorbei.</p>
                    <div className={styles.emptyBtns}>
                      <button type="button" className={styles.btnNavy} onClick={zuruecksetzen}>
                        Alle Gesuche zeigen
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className={styles.empty}>
                    <h2>Gerade ist kein Gesuch veröffentlicht.</h2>
                    <p>
                      Neue Gesuche kommen laufend dazu. Du suchst selbst jemanden auf der anderen Seite der Grenze? Dann sei
                      das erste.
                    </p>
                    <div className={styles.emptyBtns}>
                      <Link href="/anfrage-einreichen" className={styles.btnNavy}>
                        Gesuch kostenlos aufgeben →
                      </Link>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* ── ABGELAUFENE BEISPIELE ── */}
        <section className={styles.abgelaufen}>
          <div className={styles.inner}>
            <p className="eyebrow">— Abgelaufen</p>
            <h2>
              Abgelaufene Beispiele. <em>Zur Anregung.</em>
            </h2>
            <p className={styles.lead}>
              Diese Gesuche sind abgelaufen. Es sind erfundene Beispiele. Sie zeigen, was man auf dem Marktplatz suchen
              kann, und vielleicht bringen sie dich auf eine eigene Idee.
            </p>
            <AbgelaufeneBeispiele />
            <p className={styles.mehrIdeen}>
              Noch mehr Ideen nach Branche findest du <Link href="/#ideen">auf der Startseite →</Link>
            </p>
          </div>
        </section>

        {/* ── ABSCHLUSS ── */}
        <section className={styles.closing}>
          <div className={`${styles.inner} ${styles.closingInner}`}>
            <h2>
              Du suchst selbst jemanden? <em>Erzähl es uns.</em>
            </h2>
            <div className={styles.emptyBtns}>
              <Link href="/anfrage-einreichen" className={styles.btnGold}>
                Gesuch kostenlos aufgeben →
              </Link>
              <Link href="/#ablauf" className={styles.btnGhost}>
                So läuft es
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
