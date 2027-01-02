import Link from 'next/link'
import Icon from '@/components/ui/Icon'
import { RichtungFlaggen } from '@/components/ui/Flagge'
import { antwortenListe, bedingungenAus, findeKategorie, type Fragebogen } from '@/lib/kategorien'
import { KATEGORIE_LOOK } from '@/lib/kategorieFarben'
import styles from './AnzeigeAnsicht.module.css'

export type Vorbereitung = {
  produktunterlagen?: boolean
  preislisten?: boolean
  zertifikate?: boolean
  produktproben?: boolean
  marketingmaterial?: boolean
  referenzen?: boolean
  webseiteDeutsch?: boolean
  notiz?: string
}

export type AnzeigeDaten = {
  anzeigenId: string
  richtung: string
  branche: string
  artLabel: string
  standort: string
  ziel: string
  beschreibung: string
  motivation?: string | null
  ziele: string[]
  partnerErwartungen: string[]
  mustHaves?: string | null
  niceToHaves?: string | null
  zielgruppe: string[]
  vorbereitung?: Vorbereitung | null
  fragebogen?: Fragebogen | null
  reifegradScore: number
  reifegradBeschreibung?: string | null
  projektStart?: Date | null
  projektEnde?: Date | null
  erstgespraechBis?: Date | null
  gueltigBis: Date
  eingestellt: Date
}

const STUFEN = ['Erste Idee', 'Konkrete Richtung', 'Gut vorbereitet', 'Startklar']
const stufeAus = (score: number) => (score <= 3 ? 0 : score <= 6 ? 1 : score <= 8 ? 2 : 3)

const VORBEREITUNG_LABEL: [keyof Vorbereitung, string][] = [
  ['produktunterlagen', 'Produktunterlagen'],
  ['preislisten', 'Preislisten'],
  ['zertifikate', 'Zertifikate'],
  ['produktproben', 'Produktproben'],
  ['marketingmaterial', 'Marketingmaterial'],
  ['referenzen', 'Referenzen'],
  ['webseiteDeutsch', 'Website auf Deutsch'],
]

const VORHER_UEBERLEGEN = [
  'Was passt?',
  'Was fehlt noch?',
  'Wie sähe dein erster Schritt aus?',
]

const tag = (d: Date) => new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }).format(d)
const monat = (d: Date) => new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric' }).format(d)

export default function AnzeigeAnsicht({ a }: { a: AnzeigeDaten }) {
  const stufe = stufeAus(a.reifegradScore)
  const richtungText = a.richtung === 'de_dk' ? 'DE → DK' : 'DK → DE'
  const richtungLang = a.richtung === 'de_dk' ? 'Deutschland sucht in Dänemark' : 'Dänemark sucht in Deutschland'
  const partner = [...a.partnerErwartungen, ...bedingungenAus(a.mustHaves)]
  const kategorie = findeKategorie(a.fragebogen?.kategorie)
  const look = kategorie && KATEGORIE_LOOK[kategorie.key]
  const antworten = a.fragebogen ? antwortenListe(a.fragebogen, true) : []
  const vorschau = kategorie ? ['Was reizt dich daran?', 'Erfüllst du die Bedingungen?', ...kategorie.interessent.map(f => f.label)] : VORHER_UEBERLEGEN
  const vorhanden = a.vorbereitung
    ? VORBEREITUNG_LABEL.filter(([k]) => !!a.vorbereitung?.[k]).map(([, l]) => l)
    : []
  const hatZeit = a.projektStart || a.projektEnde || a.erstgespraechBis
  const interesse = `/interesse/${a.anzeigenId}`

  return (
    <main>
      {kategorie && look && (
        <div className={styles.art} style={{ background: look.farbe }}>
          <p className={styles.inner}><Icon name={look.icon} groesse={28} /><strong>{look.kurz}</strong><span>{kategorie.zweck}</span></p>
        </div>
      )}
      <section className={styles.head}>
        <div className={styles.inner}>
          <Link href="/marktplatz" className={styles.back}>← Alle Gesuche</Link>
          <div className={styles.chips}>
            <span className={styles.chip} title={richtungLang}>
              <RichtungFlaggen richtung={richtungText} /> {richtungText}
            </span>
            {a.branche && <span className={styles.chip}>{a.branche}</span>}
            {a.artLabel && !look && <span className={styles.chip}>{a.artLabel}</span>}
            {a.standort && <span className={styles.chip}>{a.standort}</span>}
          </div>
          <h1 className={styles.title}>{a.ziel || `Gesuch aus der Branche ${a.branche}`}</h1>
          <p className={styles.sub}>
            {richtungLang} · Gesuch {a.anzeigenId} · gültig bis {tag(a.gueltigBis)}
          </p>
        </div>
      </section>

      <section className={styles.body}>
        <div className={`${styles.inner} ${styles.layout}`}>
          <article className={styles.article}>
            <div className={styles.block}>
              <span className={styles.label}>{kategorie ? 'Welche Zusammenarbeit wir uns wünschen' : 'Wen wir suchen'}</span>
              <p className={styles.lead}>{a.beschreibung}</p>
            </div>

            <div className={styles.reife}>
              <div className={styles.reifeKopf}>
                <span className={styles.label}>Selbsteinschätzung</span>
                <strong>{STUFEN[stufe]}</strong>
              </div>
              <ol className={styles.stufen} aria-label={`Selbsteinschätzung: ${STUFEN[stufe]}`}>
                {STUFEN.map((s, i) => (
                  <li key={s} className={i <= stufe ? styles.stufeAn : ''}>
                    <span />
                    {s}
                  </li>
                ))}
              </ol>
              {a.reifegradBeschreibung && <p className={styles.zitat}>„{a.reifegradBeschreibung}“</p>}
            </div>

            {a.motivation && (
              <div className={styles.block}>
                <span className={styles.label}>Warum wir suchen</span>
                <p>{a.motivation}</p>
              </div>
            )}

            {a.ziele.length > 0 && (
              <div className={styles.block}>
                <span className={styles.label}>Was ein gutes Ergebnis wäre</span>
                <ul className={styles.liste}>{a.ziele.map(z => <li key={z}>{z}</li>)}</ul>
              </div>
            )}

            {partner.length > 0 && (
              <div className={styles.block}>
                <span className={styles.label}>Was unser Gegenüber mitbringen sollte</span>
                <ul className={styles.liste}>{partner.map(p => <li key={p}>{p}</li>)}</ul>
              </div>
            )}

            {a.niceToHaves && (
              <div className={styles.block}>
                <span className={styles.label}>Schön wäre außerdem</span>
                <p>{a.niceToHaves}</p>
              </div>
            )}

            {antworten.map(x => (
              <div key={x.key} className={styles.block}>
                <span className={styles.label}>{x.label}</span>
                <p className={styles.antwort}>{x.antwort}</p>
              </div>
            ))}

            {(vorhanden.length > 0 || a.vorbereitung?.notiz) && (
              <div className={styles.block}>
                <span className={styles.label}>Was wir mitbringen</span>
                {vorhanden.length > 0 && (
                  <div className={styles.tags}>{vorhanden.map(v => <span key={v} className={styles.tag}>✓ {v}</span>)}</div>
                )}
                {a.vorbereitung?.notiz && <p className={styles.notiz}>{a.vorbereitung.notiz}</p>}
              </div>
            )}

            {hatZeit && (
              <div className={styles.block}>
                <span className={styles.label}>Zeitrahmen</span>
                <dl className={styles.zeit}>
                  {(a.projektStart || a.projektEnde) && (
                    <div>
                      <dt>Aktive Suche</dt>
                      <dd>
                        {a.projektStart ? monat(a.projektStart) : 'ab sofort'}
                        {a.projektEnde ? ` bis ${monat(a.projektEnde)}` : ''}
                      </dd>
                    </div>
                  )}
                  {a.erstgespraechBis && (
                    <div>
                      <dt>Erste Gespräche bis</dt>
                      <dd>{tag(a.erstgespraechBis)}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}

            {a.zielgruppe.length > 0 && (
              <div className={styles.block}>
                <span className={styles.label}>Besonders interessant für</span>
                <div className={styles.tags}>{a.zielgruppe.map(z => <span key={z} className={styles.tag}>{z}</span>)}</div>
              </div>
            )}
          </article>

          <aside className={styles.aside}>
            <div className={styles.cta}>
              <span className={styles.ctaLabel}>Passt das zu dir?</span>
              <p>Erzähl uns kurz, warum du gut passt. Wir lesen deine Nachricht und melden uns.</p>
              <span className={styles.ctaKlein}>Das fragen wir dich:</span>
              <ul>{vorschau.map(f => <li key={f}>{f}</li>)}</ul>
              <Link href={interesse} className={styles.ctaBtn}>Ich interessiere mich →</Link>
              <span className={styles.ctaHinweis}>Für dich kostenlos. Kontaktdaten gibt es erst, wenn beide Ja sagen.</span>
            </div>

            <div className={styles.box}>
              <span className={styles.boxLabel}>✓ Von Easy B2B geprüft</span>
              <p>Ein Mensch hat dieses Gesuch vor der Veröffentlichung gelesen und bei Bedarf nachgefragt.</p>
            </div>

            <div className={styles.box}>
              <span className={styles.boxLabel}>Anonym veröffentlicht</span>
              <p>Firmenname und Kontaktdaten bleiben bei uns, bis beide Seiten zustimmen.</p>
            </div>

            <dl className={styles.fakten}>
              <div><dt>Gesuch</dt><dd>{a.anzeigenId}</dd></div>
              <div><dt>Eingestellt</dt><dd>{tag(a.eingestellt)}</dd></div>
              <div><dt>Gültig bis</dt><dd>{tag(a.gueltigBis)}</dd></div>
            </dl>
          </aside>
        </div>
      </section>
    </main>
  )
}
