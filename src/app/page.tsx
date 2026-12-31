import Link from 'next/link'
import { RichtungFlaggen } from '@/components/ui/Flagge'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import Netzwerk from '@/components/home/Netzwerk'
import IdeenFinden from '@/components/home/IdeenFinden'
import MusterErklaert from '@/components/home/MusterErklaert'
import AblaufWarum from '@/components/home/AblaufWarum'
import MarktplatzVorschau from '@/components/home/MarktplatzVorschau'
import Einblenden from '@/components/home/Einblenden'
import SchrittKopf from '@/components/home/SchrittKopf'
import SchrittLeiste from '@/components/home/SchrittLeiste'
import { HOME_FAQ, LAUFBAND, WAS_GEHT } from '@/lib/content'
import { KENNST_DU_DAS, NACH_DEM_MATCH, NACH_DEM_MATCH_WARUM } from '@/lib/ideen'
import styles from './page.module.css'
import b from '@/components/home/Bereiche.module.css'

export const metadata = {
  title: 'Easy B2B – das deutsch-dänische Unternehmernetzwerk',
  description:
    'Easy B2B ist ein grenzüberschreitendes Unternehmernetzwerk für Deutschland und Dänemark. Wir machen aus Zufallskontakten ein System und bringen Unternehmen und die Menschen dahinter zusammen.',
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
  return (
    <>
      <Nav />

      <main id="start">
        {/* ── 1 · START ── */}
        <section id="worum" className={styles.hero}>
          <Netzwerk />
          <div className={styles.heroInner}>
            <div className={styles.heroText}>
              <span className={styles.pill}>
                <RichtungFlaggen richtung="beide" hoehe={12} />
                Deutsch-dänisches Unternehmernetzwerk
              </span>
              <h1 className={styles.heroTitle}>
                Gute Geschäftskontakte über die Grenze entstehen oft zufällig. <em>Wir machen daraus ein System.</em>
              </h1>
              <p className={styles.heroSub}>
                Easy B2B verbindet Unternehmen aus Deutschland und Dänemark und vor allem die Menschen dahinter. Du sagst
                uns, wen du suchst. Wir prüfen dein Anliegen, suchen das passende Gegenüber und stellen euch einander vor.
                Erst wenn beide Ja sagen, gibt es den Kontakt.
              </p>
              <div className={styles.heroBtns}>
                <Link href="/anfrage-einreichen" className={styles.btnNavy}>
                  Gesuch kostenlos aufgeben →
                </Link>
                <Link href="/marktplatz" className={styles.btnLight}>
                  Marktplatz ansehen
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
              <a href="#ideen" className={styles.scrollHinweis}>
                <span>So funktioniert es, in vier Schritten</span>
                <span className={styles.scrollPfeil} aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        {/* Laufband */}
        <div className={styles.ticker} aria-label={'Beispiele: ' + LAUFBAND.map((t) => `${t.art}: ${t.text}`).join(' · ')}>
          <span className={styles.tickerLabel} aria-hidden="true">Beispiele</span>
          <div className={styles.tickerTrack} aria-hidden="true">
            {[...LAUFBAND, ...LAUFBAND].map((t, i) => (
              <span key={i} className={styles.tickerItem}>
                <b className={styles.tickerArt}>{t.art}</b>
                {t.text}
              </span>
            ))}
          </div>
        </div>

        <SchrittLeiste />

        {/* ── BEREICH 2 · IDEEN FINDEN ── */}
        <section id="ideen" className={`${styles.section} ${styles.bgCream}`}>
          <div className={styles.inner}>
            <Einblenden>
              <SchrittKopf nr={2} von={4} eyebrow="Ideen finden">
                Was suchen andere? <em>Und was könntest du suchen?</em>
              </SchrittKopf>
              <p className={b.einleitung}>
                Es fehlt selten an Kontakten. Meist fehlt der eine richtige, und jemand, der beide Seiten versteht.
                Kommt dir einer dieser Sätze bekannt vor?
              </p>
            </Einblenden>
            <ul className={b.kennst}>
              {KENNST_DU_DAS.map((k, i) => (
                <Einblenden as="li" key={k.text} verzoegerung={(i % 3) * 90}>
                  <span aria-hidden="true">{k.emoji}</span>
                  <span>{k.text}</span>
                </Einblenden>
              ))}
            </ul>
            <Einblenden>
              <h3 className={b.zwischen}>So sehen Gesuche in deiner Branche aus.</h3>
              <p className={b.zwischenText}>
                Wähl eine Branche und klapp ein Beispiel auf. Vielleicht entdeckst du einen Partner, an den du noch gar
                nicht gedacht hast.
              </p>
              <IdeenFinden />
            </Einblenden>
          </div>
        </section>

        {/* ── BEREICH 3 · WIE FUNKTIONIERT DAS ── */}
        <section id="ablauf" className={`${styles.section} ${styles.bgWhite}`}>
          <div className={styles.inner}>
            <Einblenden>
              <SchrittKopf nr={3} von={4} eyebrow="So funktioniert es">
                So sieht ein gutes Gesuch aus. <em>Und so wird daraus ein Gespräch.</em>
              </SchrittKopf>
              <p className={b.einleitung}>
                Ein gutes Gesuch ist konkret und gut vorbereitet. Es sagt, wen du suchst, was du mitbringst und wer du
                bist. So weiß die andere Seite sofort, ob sie passt, und ihr habt eine gemeinsame Grundlage, bevor ihr
                überhaupt sprecht.
              </p>
            </Einblenden>
            <Einblenden>
              <MusterErklaert />
            </Einblenden>
            <Einblenden>
              <div className={b.vergleich}>
                <div className={b.nein}>
                  <span>Nicht so</span>
                  <p>„{WAS_GEHT.werbung}“</p>
                </div>
                <div className={b.ja}>
                  <span>Sondern so</span>
                  <p>„{WAS_GEHT.konkret}“</p>
                </div>
              </div>
            </Einblenden>

            <Einblenden>
              <h3 className={b.zwischen}>Beide Seiten werden vorbereitet.</h3>
              <p className={b.zwischenText}>
                Nicht nur das Gesuch wird geprüft. Auch wer sich meldet, erzählt erst, warum er helfen kann, und wir
                sprechen mit ihm. Wähl deine Sicht:
              </p>
              <AblaufWarum />
              <p className={b.ablaufSchluss}>
                Darum ist jedes Kennenlernen bei uns ein vorbereitetes Gespräch und kein Zufallstreffer. Lieber kein
                Kontakt als ein schlechter.
              </p>
            </Einblenden>
          </div>
        </section>

        {/* ── BEREICH 4 · NACH DEM MATCH ── */}
        <section id="nach-dem-match" className={`${styles.section} ${styles.bgCream}`}>
          <div className={styles.inner}>
            <Einblenden>
              <SchrittKopf nr={4} von={4} eyebrow="Nach dem Match">
                Ihr habt beide Ja gesagt. <em>Jetzt redet ihr miteinander.</em>
              </SchrittKopf>
              <p className={b.einleitung}>
                Ein Match ist bei uns kein Datensatz, den man weiterleitet. Es ist der Anfang eines Gesprächs zwischen
                zwei Menschen, die sich vorher nicht kannten. Darum geben wir beiden etwas mit auf den Weg.
              </p>
            </Einblenden>
            <ol className={b.zeitleiste}>
              {NACH_DEM_MATCH.map((s, i) => (
                <Einblenden as="li" key={s.titel} verzoegerung={i * 90}>
                  <span className={b.wann}>{s.wann}</span>
                  <h4>{s.titel}</h4>
                  <p>{s.text}</p>
                </Einblenden>
              ))}
            </ol>
            <Einblenden>
              <div className={b.matchUnten}>
                <div className={b.warumKasten}>
                  <h4>Warum das so ist</h4>
                  <dl>
                    {NACH_DEM_MATCH_WARUM.map(w => (
                      <div key={w.titel}>
                        <dt>{w.titel}</dt>
                        <dd>{w.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className={b.kosten}>
                  <h4>Was kostet das?</h4>
                  <p>
                    Ein Gesuch aufgeben und stöbern kostet nichts. <strong>Kosten entstehen erst bei Erfolg</strong>, also
                    wenn beide Seiten Ja gesagt haben und der Kontakt zustande kommt.
                  </p>
                  <p>Bevor du Ja sagst, siehst du, ob und was der Kontakt kostet. Du zahlst für ein Ergebnis, nicht für die Hoffnung darauf.</p>
                  <Link href="/anfrage-einreichen">Jetzt Gesuch aufgeben →</Link>
                </div>
              </div>
            </Einblenden>
          </div>
        </section>

        {/* ── MARKTPLATZ ── */}
        <section id="marktplatz" className={`${styles.section} ${styles.bgWhite}`}>
          <div className={styles.inner}>
            <Einblenden>
              <p className="eyebrow">— Marktplatz</p>
              <h2>
                Hier stehen die Gesuche. <em>Anonym und persönlich geprüft.</em>
              </h2>
              <p className={b.einleitung}>
                Auf dem Marktplatz findest du alle freigegebenen Gesuche, ohne Firmennamen und Kontaktdaten. Passt eins zu
                dir, erzählst du kurz, warum du helfen kannst. Das kostet dich nichts.
              </p>
              <MarktplatzVorschau />
            </Einblenden>
          </div>
        </section>

        {/* ── 6 · BEGEGNUNGEN ── */}
        <section id="begegnungen" className={`${styles.section} ${styles.bgCream}`}>
          <div className={`${styles.inner} ${styles.split} ${styles.center}`}>
          <Einblenden>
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
          </Einblenden>
          </div>
        </section>

        {/* ── 7 · ÜBER UNS ── */}
        <section id="ueber-uns" className={`${styles.section} ${styles.bgWhite}`}>
          <div className={`${styles.inner} ${styles.split}`}>
          <Einblenden>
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
          </Einblenden>
          </div>
        </section>

        {/* ── 8 · KURZ GEFRAGT ── */}
        <section id="fragen" className={`${styles.section} ${styles.bgCream}`}>
          <div className={`${styles.inner} ${styles.innerNarrow}`}>
          <Einblenden>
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
          </Einblenden>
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
