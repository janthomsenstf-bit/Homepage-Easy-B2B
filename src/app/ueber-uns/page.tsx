import Link from 'next/link'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import { SITE, WERTE } from '@/lib/content'
import styles from './page.module.css'

export const metadata = {
  title: 'Über uns – Easy B2B',
}

export default function UeberUns() {
  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <div className={styles.hero}>
        <div className={styles.heroContent}>
        <p className="eyebrow">— Wer dahintersteht</p>
        <h1>
          Menschen <em>zusammenbringen.</em>
        </h1>
        <p>
          Wir vernetzen Unternehmen und insbesondere die Menschen hinter den Unternehmen miteinander.
        </p>
        </div>
      </div>

      {/* ── WIE ES ANFING ── */}
      <section className={`sec sec-white ${styles.section}`} id="jan">
        <div className={styles.janCard}>
          <div className={styles.janAv}>JT</div>
          <div>
            <div className={styles.janName}>{SITE.jan.name}</div>
            <div className={styles.janRole}>Easy B2B</div>
            <div className={styles.story}>
              <p>
                Bei meiner Arbeit mit{' '}
                <a href="https://etablering-tyskland.com" target="_blank" rel="noopener noreferrer">
                  Etablering-Tyskland
                </a>{' '}
                begleite ich dänische Unternehmerinnen und Unternehmer bei der Gründung in Deutschland. Dabei
                habe ich mich gefragt, wie ich ihnen auch bei der Suche nach den ersten Kunden oder einem
                passenden Vertriebspartner helfen kann.
              </p>
              <p>
                Aus dieser Überlegung ist Easy B2B entstanden. Heute bringen wir Menschen aus Deutschland und
                Dänemark miteinander ins Gespräch. Manchmal entsteht daraus eine langjährige Zusammenarbeit.
                Manchmal bringt schon das erste Gespräch eine Erkenntnis, die beiden Seiten weiterhilft.
              </p>
            </div>
            <div className={styles.janLinks}>
              <a href={SITE.jan.linkedin} target="_blank" rel="noopener noreferrer" className={styles.janLi}>
                {SITE.jan.linkedinLabel} →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── WERTE ── */}
      <section className={`sec sec-off ${styles.section}`}>
        <p className="eyebrow">Was uns wichtig ist</p>
        <h2>Lieber kein Match als ein schlechtes.</h2>
        <div className={styles.werteGrid}>
          {WERTE.map((w, i) => (
            <div key={w.title} className={styles.werteCard}>
              <div className={styles.werteNr}>{i + 1}</div>
              <div className={styles.werteTitle}>{w.title}</div>
              <p className={styles.werteText}>{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── UNABHÄNGIGKEIT ── */}
      <section className={`sec sec-white ${styles.section}`} id="unabhaengig">
        <p className="eyebrow">Unabhängig</p>
        <h2>Niemand bezahlt dafür, vorgestellt zu werden.</h2>
        <p className="sec-intro">
          Easy B2B hat keine Sponsoren, keine bezahlten Platzierungen und keine Werbepartner. Im Fragebogen, in
          deinem Gesuch, beim Match und beim Nachfassen bieten wir dir nichts anderes zum Kauf an. Die
          Vermittlung soll aus eigener Kraft Nutzen stiften.
        </p>
        <p className="sec-intro">
          Was es gibt, sind Netzwerke, in denen ich selbst Mitglied bin und aktiv mitgestalte, zum Beispiel der
          BVMW. Dort lernen wir Menschen persönlich kennen, und manchmal entsteht genau dort der passende Kontakt.
        </p>
      </section>

      {/* ── PARTNERPOOL ── */}
      <section className={`sec sec-off ${styles.section}`} id="partner">
        <p className="eyebrow">Mitmachen</p>
        <h2>In den vertraulichen Partnerpool.</h2>
        <p className="sec-intro">
          Du bist Handelsvertreter, Food-Scout, Logistikpartnerin oder hast ein Netzwerk in deiner Branche?
          Dann hinterlege ein geprüftes Profil. Wir gleichen neue Gesuche damit ab und fragen dich, wenn etwas
          passt.
        </p>
        <div className={styles.partnerBox}>
          <div className={styles.partnerCol}>
            <div className={styles.partnerFeature}>
              <span className={styles.partnerIcon}>✓</span>
              <span>Branche, Region, Zielkunden und gewünschte Anfragen einmal hinterlegen</span>
            </div>
            <div className={styles.partnerFeature}>
              <span className={styles.partnerIcon}>✓</span>
              <span>Bei einem passenden Gesuch bestätigst du nur dein Interesse und ergänzt, was fehlt</span>
            </div>
            <div className={styles.partnerFeature}>
              <span className={styles.partnerIcon}>✓</span>
              <span>Der Pool ist intern. Es gibt kein öffentliches Verzeichnis und keine Einzelporträts</span>
            </div>
            <div className={styles.partnerFeature}>
              <span className={styles.partnerIcon}>✓</span>
              <span>Für dich kostenlos. Die Drei-Tage-Zusage zum ersten Anruf gilt auch hier</span>
            </div>
          </div>
          <div>
            <Link href="/kontakt" className="btn-primary">
              Gespräch anfragen →
            </Link>
            <p className={styles.partnerNote}>Wir melden uns persönlich.</p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={`sec sec-navy ${styles.section}`}>
        <p className="eyebrow eyebrow-amber">Loslegen</p>
        <h2>Wen suchst du auf der anderen Seite der Grenze?</h2>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
          <Link href="/anfrage-einreichen" className="btn-amber">Gesuch kostenlos aufgeben →</Link>
          <Link
            href="/marktplatz"
            className="btn-outline"
            style={{ color: '#e8f0f8', borderColor: 'rgba(255,255,255,.2)' }}
          >
            Gesuche ansehen
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
