import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import GesuchStart from '@/components/gesuch/GesuchStart'
import { HOME_FAQ, WAS_GEHT } from '@/lib/content'
import { FRAGEN_HOECHSTENS } from '@/lib/kategorien'
import styles from './page.module.css'

export const metadata = {
  title: 'Gesuch aufgeben – Easy B2B',
  description:
    'Beschreib, wen du auf der anderen Seite der Grenze suchst. Kostenlos, anonym veröffentlicht und persönlich geprüft.',
}

const DANACH = [
  { titel: 'Wir lesen dein Gesuch', text: 'innerhalb von 48 Stunden, mit Rückfragen, falls etwas fehlt' },
  { titel: 'Anonym veröffentlicht', text: 'ohne Firmennamen und Kontaktdaten, auf Deutsch und Dänisch' },
  { titel: 'Interessenten melden sich', text: 'du siehst ihre Karte und entscheidest' },
  { titel: 'Kontakt bei Ja + Ja', text: 'erst dann gibt es Kontaktdaten, den Betrag siehst du vorher' },
]

export default function GesuchAufgeben() {
  return (
    <>
      <Nav />

      <main>
        <section className={styles.head}>
          <div className={styles.inner}>
            <p className="eyebrow">— Gesuch aufgeben</p>
            <h1>
              Wen suchst du? <em>Erzähl es uns.</em>
            </h1>
            <p className={styles.lead}>
              Beschreib in deinen eigenen Worten, wen du auf der anderen Seite der Grenze suchst, auf Deutsch oder Dänisch.
              Dafür legst du ein kostenloses Konto an. Dein Gesuch erscheint ohne Firmennamen.
            </p>
          </div>
        </section>

        <section className={styles.body} id="formular">
          <div className={`${styles.inner} ${styles.layout}`}>
            <div className={styles.formCol}>
              <GesuchStart />
            </div>

            <aside className={styles.aside}>
              <div className={styles.box}>
                <span className={styles.boxLabel}>Darum geht es</span>
                <p className={styles.umfang}>
                  Höchstens {FRAGEN_HOECHSTENS} kurze Fragen, eine pro Seite und mit Beispielantworten. Zum Schluss brauchen wir noch dein
                  Unternehmen und deinen Kontakt.
                </p>
                <ol className={styles.five}>
                  {WAS_GEHT.fragen.map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ol>
              </div>

              <div className={styles.box}>
                <span className={styles.boxLabel}>Konkret statt Werbung</span>
                <p className={styles.no}>„{WAS_GEHT.werbung}“</p>
                <p className={styles.yes}>„{WAS_GEHT.konkret}“</p>
              </div>

              <div className={styles.box}>
                <span className={styles.boxLabel}>Was danach passiert</span>
                <ol className={styles.after}>
                  {DANACH.map(d => (
                    <li key={d.titel}>
                      <strong>{d.titel}</strong>
                      <span>{d.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </section>

        <section className={styles.faqSection}>
          <div className={styles.faqInner}>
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
      </main>

      <Footer />
    </>
  )
}
