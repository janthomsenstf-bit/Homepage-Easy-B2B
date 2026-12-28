import Link from 'next/link'
import { RichtungFlaggen } from '@/components/ui/Flagge'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import Netzwerk from '@/components/home/Netzwerk'
import Ablauf from '@/components/home/Ablauf'
import {
  BEISPIEL_GESUCHE,
  FUER_WEN,
  HOME_FAQ,
  LAUFBAND,
  MUSTERANZEIGE,
  PRUEFKRITERIEN,
  REIFE_STUFEN,
  WAS_GEHT,
} from '@/lib/content'
import styles from './page.module.css'

export const metadata = {
  title: 'Easy B2B – Wen suchst du auf der anderen Seite der Grenze?',
  description:
    'Easy B2B bringt Unternehmen aus Deutschland und Dänemark zusammen, die ein konkretes Anliegen haben. Persönlich geprüft, anonym veröffentlicht, Kontakt erst wenn beide Ja sagen.',
}

const VERTRAUEN = [
  { titel: 'Persönlich geprüft', text: 'jedes Gesuch, jede Antwort', icon: 'lupe' },
  { titel: 'Anonym veröffentlicht', text: 'ohne Namen und Kontaktdaten', icon: 'schloss' },
  { titel: 'Kontakt bei Ja + Ja', text: 'erst wenn beide zustimmen', icon: 'haken' },
] as const

function Icon({ name }: { name: 'lupe' | 'schloss' | 'haken' }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {name === 'lupe' && (
        <>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-5-5" />
        </>
      )}
      {name === 'schloss' && (
        <>
          <rect x="4" y="10" width="16" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 018 0v3" />
        </>
      )}
      {name === 'haken' && <path d="M5 12l4 4 10-10" />}
    </svg>
  )
}

export default function Home() {
  const reifeIndex = REIFE_STUFEN.indexOf(MUSTERANZEIGE.reife)

  return (
    <>
      <Nav />

      <main id="start">
        {/* ── 1 · START ── */}
        <section className={styles.hero}>
          <Netzwerk />
          <div className={styles.heroInner}>
            <div className={styles.heroText}>
              <span className={styles.pill}>
                <RichtungFlaggen richtung="beide" hoehe={12} />
                Geprüfter B2B-Marktplatz für Deutschland und Dänemark
              </span>
              <h1 className={styles.heroTitle}>
                <em>Wen suchst du</em> auf der anderen Seite der Grenze?
              </h1>
              <p className={styles.heroSub}>
                Easy B2B bringt Unternehmen aus Deutschland und Dänemark zusammen. Du suchst einen Vertriebspartner,
                Lieferanten oder Kunden im Nachbarland? Beschreib uns dein Vorhaben. Wir schauen persönlich hin, fragen nach
                und stellen dir interessierte Kontakte vor, wenn es fachlich passt.
              </p>
              <div className={styles.heroBtns}>
                <Link href="/anfrage-einreichen" className={styles.btnNavy}>
                  Gesuch kostenlos aufgeben →
                </Link>
                <Link href="/marktplatz" className={styles.btnLight}>
                  Gesuche ansehen
                </Link>
              </div>
              <p className={styles.heroNote}>
                Deine Anzeige ist kostenlos. Bevor du einen Kontakt annimmst, siehst du, ob und was er kostet.
              </p>
              <ul className={styles.trust}>
                {VERTRAUEN.map(v => (
                  <li key={v.titel}>
                    <Icon name={v.icon} />
                    <div>
                      <strong>{v.titel}</strong>
                      <span>{v.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <aside className={styles.board} aria-label="Beispiele für Gesuche">
              <div className={styles.boardHead}>
                <span>So sehen Gesuche aus</span>
                <span className={styles.muted}>Beispiele</span>
              </div>
              <ul className={styles.boardList}>
                {BEISPIEL_GESUCHE.map(g => (
                  <li key={g.titel}>
                    <span className={styles.dir}><RichtungFlaggen richtung={g.richtung} /></span>
                    <div>
                      <strong>{g.titel}</strong>
                      <span>{g.ort}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className={styles.boardNote}>
                Wir starten gerade. Die ersten echten Gesuche werden jetzt geprüft und erscheinen dann im Marktplatz.
              </p>
              <Link href="/marktplatz" className={styles.boardLink}>
                Zum Marktplatz →
              </Link>
            </aside>
          </div>
        </section>

        {/* Laufband */}
        <div className={styles.ticker} aria-label={LAUFBAND.join(' · ')}>
          <div className={styles.tickerTrack} aria-hidden="true">
            {[...LAUFBAND, ...LAUFBAND].map((t, i) => (
              <span key={i}>● {t}</span>
            ))}
          </div>
        </div>

        {/* ── 2 · FÜR WEN IST DAS? ── */}
        <section id="fuer-wen" className={`${styles.section} ${styles.bgWhite}`}>
          <div className={styles.inner}>
            <p className="eyebrow">— Für wen ist das?</p>
            <h2>
              Wen suchst du? <em>Ein paar Ideen.</em>
            </h2>
            <ul className={styles.tiles}>
              {FUER_WEN.map(f => (
                <li key={f.titel}>
                  <Link
                    href={`/anfrage-einreichen?art=${f.art}${f.richtung === 'DK → DE' ? '&richtung=dk_de' : f.richtung === 'DE → DK' ? '&richtung=de_dk' : ''}&gesucht=${encodeURIComponent(f.titel)}`}
                    className={styles.tile}
                  >
                    <span className={styles.tileDir}>
                      <RichtungFlaggen richtung={f.richtung} /> <span>{f.richtung}</span>
                    </span>
                    <strong>{f.titel}</strong>
                    <span>{f.text}</span>
                    <span className={styles.tileArrow} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className={styles.tilesNote}>
              Nichts Passendes dabei? <Link href="/anfrage-einreichen">Beschreib einfach, wen du suchst →</Link>
            </p>
          </div>
        </section>

        {/* ── 3 · GESUCHE: MUSTERANZEIGE UND SPIELREGELN ── */}
        <section id="gesuche" className={`${styles.section} ${styles.bgCream}`}>
          <div className={styles.inner}>
            <p className="eyebrow">— So sieht ein Gesuch aus</p>
            <h2 className={styles.narrow}>
              Konkret statt Werbung. <em>Anonym, aber aussagekräftig.</em>
            </h2>

            <article className={styles.sample}>
              <div className={styles.sampleMain}>
                <div className={styles.chips}>
                  <span className={styles.chipDashed}>Musteranzeige · fiktiv</span>
                  <span className={styles.chip}><RichtungFlaggen richtung="DK → DE" /> DK → DE</span>
                  {MUSTERANZEIGE.eckdaten.slice(1).map(e => (
                    <span key={e.label} className={styles.chip}>
                      {e.wert}
                    </span>
                  ))}
                </div>
                <h3 className={styles.sampleTitle}>{MUSTERANZEIGE.titel}</h3>
                <div className={styles.sampleCols}>
                  {MUSTERANZEIGE.abschnitte.map(a => (
                    <div key={a.titel}>
                      <strong>{a.titel}</strong>
                      <p>{a.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.sampleSide}>
                <div>
                  <span className={styles.monoLabel}>Selbsteinschätzung</span>
                  <ol className={styles.barometer} aria-label={`Selbsteinschätzung: ${MUSTERANZEIGE.reife}`}>
                    {REIFE_STUFEN.map((s, i) => (
                      <li key={s} className={i <= reifeIndex ? styles.barOn : ''} title={s} />
                    ))}
                  </ol>
                  <strong>{MUSTERANZEIGE.reife}</strong>
                  <p>„{MUSTERANZEIGE.reifeBegruendung}“</p>
                </div>
                <div className={styles.sampleCheck}>
                  <strong>✓ Von Easy B2B geprüft</strong>
                  <p>{MUSTERANZEIGE.pruefung}</p>
                </div>
                <span className={styles.sampleBtn} aria-disabled="true">
                  Ich interessiere mich · nur Beispiel
                </span>
                <p className={styles.small}>
                  Danach fragen wir dich kurz, was du mitbringst, was noch fehlt und wie dein erster Schritt aussähe.
                </p>
              </div>
            </article>

            <div className={styles.rules} id="was-geht">
              <div>
                <h3>Was darf ich? Was geht nicht?</h3>
                <div className={styles.compare}>
                  <div className={styles.no}>
                    <span>Werbung</span>
                    <p>„{WAS_GEHT.werbung}“</p>
                  </div>
                  <div className={styles.yes}>
                    <span>Konkret</span>
                    <p>„{WAS_GEHT.konkret}“</p>
                  </div>
                </div>
                <p className={styles.small}>{WAS_GEHT.nichtErlaubt}</p>
              </div>
              <div>
                <h3>Fünf Fragen führen dich durch dein Gesuch</h3>
                <ol className={styles.five}>
                  {WAS_GEHT.fragen.map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ol>
              </div>
            </div>

            <Link href="/marktplatz" className={styles.more}>
              Alle aktuellen Gesuche ansehen →
            </Link>
          </div>
        </section>

        {/* ── 4 · SO LÄUFT ES ── */}
        <section id="ablauf" className={`${styles.section} ${styles.bgWhite}`}>
          <div className={styles.inner}>
            <p className="eyebrow">— So läuft es</p>
            <h2>
              Vom Gesuch bis zum <em>ersten Anruf.</em>
            </h2>
            <Ablauf />
          </div>
        </section>

        {/* ── 5 · WIR SCHAUEN HIN ── */}
        <section id="pruefung" className={`${styles.section} ${styles.bgCream}`}>
          <div className={`${styles.inner} ${styles.split}`}>
            <div className={styles.splitMain}>
              <p className="eyebrow">— Wir schauen hin</p>
              <h2>
                Ein Mensch liest jedes Gesuch, <em>bevor etwas passiert.</em>
              </h2>
              <p className={styles.lead}>
                Jedes Gesuch und jede Interessensbekundung wird gelesen, bevor etwas veröffentlicht oder weitergegeben
                wird. Wir können nachfragen, einen anderen Weg empfehlen oder ablehnen.
              </p>
              <dl className={styles.criteria}>
                {PRUEFKRITERIEN.map(p => (
                  <div key={p.titel}>
                    <dt>{p.titel}</dt>
                    <dd>{p.text}</dd>
                  </div>
                ))}
              </dl>
              <p className={styles.small}>
                Die Basisprüfung umfasst Stammdaten, E-Mail, Telefon und ein persönliches Gespräch. Sie ist kein
                Gütesiegel für Bonität oder Geschäftserfolg.
              </p>
            </div>
            <figure className={styles.quote}>
              <blockquote>
                „Wir vernetzen Unternehmen und insbesondere die Menschen hinter den Unternehmen miteinander.“
              </blockquote>
              <figcaption>
                <strong>Jan Thomsen</strong>
                <span>Easy B2B</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── 6 · BEGEGNUNGEN ── */}
        <section id="begegnungen" className={`${styles.section} ${styles.bgWhite}`}>
          <div className={`${styles.inner} ${styles.split} ${styles.center}`}>
            <div className={styles.splitMain}>
              <p className="eyebrow">— Begegnungen</p>
              <h2>Manchmal hilft ein Gesicht mehr als jede Anzeige.</h2>
              <p className={styles.lead}>
                Neben dem Marktplatz gibt es Online-Kennenlernen und Treffen vor Ort, zum Beispiel Business-Speed-Dating
                oder „Hotdog trifft Currywurst“. Passt ein Termin zu deinem Gesuch, sagen wir dir Bescheid. Ob du dich dort
                vorstellst, entscheidest du.
              </p>
              <Link href="/events" className={styles.more}>
                Alle Veranstaltungen →
              </Link>
            </div>
            <div className={styles.events}>
              <div className={styles.eventCard}>
                <span>Hotdog trifft Currywurst</span>
                <span className={styles.mono}>Termin folgt</span>
              </div>
              <div className={styles.eventCard}>
                <span>Business-Speed-Dating online</span>
                <span className={styles.mono}>Termin folgt</span>
              </div>
              <p className={styles.small}>
                Neue Termine folgen. <Link href="/kontakt">Sag uns Bescheid</Link>, wenn du informiert werden möchtest.
              </p>
            </div>
          </div>
        </section>

        {/* ── 7 · ÜBER UNS ── */}
        <section id="ueber-uns" className={`${styles.section} ${styles.bgCream}`}>
          <div className={`${styles.inner} ${styles.split}`}>
            <div className={styles.splitSide}>
              <p className="eyebrow">— Über uns</p>
              <h2>
                Wie Easy B2B <em>entstanden ist.</em>
              </h2>
            </div>
            <div className={`${styles.splitMain} ${styles.story}`}>
              <p>
                Bei meiner Arbeit mit{' '}
                <a href="https://etablering-tyskland.com" target="_blank" rel="noopener noreferrer">
                  Etablering-Tyskland
                </a>{' '}
                begleite ich dänische Unternehmerinnen und Unternehmer bei der Gründung in Deutschland. Dabei habe ich mich
                gefragt, wie ich ihnen auch bei der Suche nach den ersten Kunden oder einem passenden Vertriebspartner
                helfen kann.
              </p>
              <p>
                Daraus ist Easy B2B entstanden. Manchmal entsteht eine langjährige Zusammenarbeit. Manchmal bringt schon das
                erste Gespräch eine Erkenntnis, die beiden Seiten weiterhilft.
              </p>
              <p className={styles.small}>
                Keine Sponsoren, keine bezahlten Platzierungen. Ich bin selbst Mitglied im BVMW und gestalte dort aktiv mit.
              </p>
              <p className={styles.signature}>Jan Thomsen</p>
              <div className={styles.links}>
                <Link href="/ueber-uns">Mehr über uns →</Link>
                <Link href="/kontakt">Partnerpool: Gespräch anfragen →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── 8 · KURZ GEFRAGT ── */}
        <section id="fragen" className={`${styles.section} ${styles.bgWhite}`}>
          <div className={`${styles.inner} ${styles.innerNarrow}`}>
            <p className="eyebrow">— Kurz gefragt</p>
            <h2>Was du vorher wissen solltest.</h2>
            <div className={styles.faq}>
              {HOME_FAQ.map((f, i) => (
                <details key={f.frage} open={i === 0}>
                  <summary>{f.frage}</summary>
                  <p>{f.antwort}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── 9 · ABSCHLUSS ── */}
        <section id="kontakt" className={styles.closing}>
          <div className={styles.closingInner}>
            <h2>
              Wen suchst du? <em>Erzähl es uns.</em>
            </h2>
            <div className={styles.heroBtns}>
              <Link href="/anfrage-einreichen" className={styles.btnGold}>
                Gesuch kostenlos aufgeben →
              </Link>
              <Link href="/kontakt" className={styles.btnGhost}>
                Erst mal sprechen
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
