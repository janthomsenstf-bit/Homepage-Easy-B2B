import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import ProcessSection from '@/components/ProcessSection'
import FAQItem from '@/components/FAQItem'
import { HOME_FAQ, MUSTERANZEIGE, PRUEFKRITERIEN, REIFE_STUFEN, WAS_GEHT } from '@/lib/content'
import styles from './page.module.css'

export const metadata = {
  title: 'Easy B2B – Wen suchst du auf der anderen Seite der Grenze?',
  description:
    'Easy B2B bringt Unternehmen aus Deutschland und Dänemark zusammen, die ein konkretes Anliegen haben. Persönlich geprüft, anonym veröffentlicht, Kontakt erst wenn beide Ja sagen.',
}

export default function Home() {
  return (
    <>
      <Nav />

      {/* ── 1. EINSTIEG MIT ZWEI WEGEN ── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>Deutschland ⟷ Dänemark · in beide Richtungen</p>
            <h1 className={styles.heroTitle}>
              Wen suchst du auf der{' '}
              <span className={styles.heroAccent}>anderen Seite der Grenze?</span>
            </h1>
            <p className={styles.heroSub}>
              Du hast ein Produkt, eine Idee oder einen konkreten Auftrag und suchst jemanden in Deutschland
              oder Dänemark, mit dem du weiterkommst? Beschreib uns dein Vorhaben. Wir schauen persönlich hin,
              fragen nach und stellen dir interessierte Kontakte vor, wenn es fachlich passt.
            </p>
            <div className={styles.heroBtns}>
              <Link href="/anfrage-einreichen" className="btn-amber">
                Gesuch kostenlos aufgeben
              </Link>
              <Link
                href="/marktplatz"
                className="btn-outline"
                style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}
              >
                Gesuche ansehen
              </Link>
            </div>
            <p className={styles.heroNote}>
              Deine Anzeige ist kostenlos. Bevor du einen Kontakt annimmst, siehst du, ob und was die
              Vermittlung kostet. · <a href="#was-geht">Was darf ich? Was geht nicht?</a>
            </p>
          </div>
          <div className={styles.heroVisual}>
            <Image
              src="/images/hero-dosentelefon.png"
              alt="Zwei Strichmännchen sprechen über ein Dosentelefon, eines mit dänischer, eines mit deutscher Flagge"
              width={420}
              height={280}
              priority
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* ── ZWEI WEGE ── */}
      <section className={styles.ways}>
        <div className={styles.inner}>
          <div className={styles.waysGrid}>
            <div className={styles.wayCard}>
              <span className={styles.wayIcon}>🔍</span>
              <h3>Du suchst jemanden</h3>
              <p>
                Zum Beispiel deinen ersten Vertriebspartner in Deutschland, einen Lieferanten in Dänemark oder
                Pilotkunden für ein neues Produkt. Du beschreibst dein Anliegen, wir bereiten es auf und
                veröffentlichen es ohne Firmennamen.
              </p>
              <Link href="/anfrage-einreichen" className="more">Gesuch aufgeben →</Link>
            </div>
            <div className={styles.wayCard}>
              <span className={styles.wayIcon}>🤝</span>
              <h3>Du kannst helfen</h3>
              <p>
                Du bist Handelsvertreter, Händlerin, Dienstleister oder hast genau die Kontakte, die jemand
                sucht? Dann schau dir die Gesuche an und erklär kurz, warum du passt. Für dich ist das
                kostenlos.
              </p>
              <Link href="/marktplatz" className="more">Gesuche ansehen →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. MUSTERANZEIGE ── */}
      <section className={styles.sample}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>So sieht ein Gesuch aus</p>
          <h2>Konkret statt Werbung</h2>
          <p className={styles.sectionIntro}>
            Ein gutes Gesuch sagt, wen du suchst, was du mitbringst und wie weit du bist. Firma, Namen und
            Kontaktdaten stehen nicht drin.
          </p>

          <article className={styles.sampleCard}>
            <div className={styles.sampleTop}>
              <span className={styles.sampleBadge}>Musteranzeige · fiktiv</span>
              <span className={styles.sampleDir}>{MUSTERANZEIGE.richtung}</span>
            </div>
            <h3 className={styles.sampleTitle}>{MUSTERANZEIGE.titel}</h3>
            <div className={styles.sampleFacts}>
              {MUSTERANZEIGE.eckdaten.map(f => (
                <div key={f.label}>
                  <span>{f.label}</span>
                  <strong>{f.wert}</strong>
                </div>
              ))}
            </div>

            <div className={styles.sampleBody}>
              {MUSTERANZEIGE.abschnitte.map(a => (
                <div key={a.titel} className={styles.sampleRow}>
                  <span className={styles.sampleLabel}>{a.titel}</span>
                  <p>{a.text}</p>
                </div>
              ))}

              <div className={styles.sampleRow}>
                <span className={styles.sampleLabel}>Wie weit wir sind</span>
                <div>
                  <p className={styles.sampleSubLabel}>Selbsteinschätzung des Unternehmens</p>
                  <ol className={styles.barometer}>
                    {REIFE_STUFEN.map(s => (
                      <li key={s} className={s === MUSTERANZEIGE.reife ? styles.barometerActive : ''}>
                        {s}
                      </li>
                    ))}
                  </ol>
                  <p className={styles.sampleQuote}>„{MUSTERANZEIGE.reifeBegruendung}“</p>
                </div>
              </div>

              <div className={styles.sampleCheck}>
                <strong>Von Easy B2B geprüft</strong>
                <p>{MUSTERANZEIGE.pruefung}</p>
              </div>
            </div>

            <div className={styles.sampleCta}>
              <span className={styles.sampleBtn} aria-disabled="true">Ich interessiere mich</span>
              <p>
                Danach fragen wir dich kurz, was du mitbringst, was noch fehlt und wie dein erster Schritt
                aussähe.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* ── WAS DARF ICH? WAS GEHT NICHT? ── */}
      <section className={styles.rules} id="was-geht">
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Was darf ich? Was geht nicht?</p>
          <h2>Ein echtes Anliegen, keine Eigenwerbung</h2>
          <div className={styles.rulesGrid}>
            <div className={styles.rulesCompare}>
              <div className={styles.rulesNo}>
                <span>Werbung</span>
                <p>„{WAS_GEHT.werbung}“</p>
              </div>
              <div className={styles.rulesYes}>
                <span>Konkret</span>
                <p>„{WAS_GEHT.konkret}“</p>
              </div>
              <p className={styles.rulesHint}>{WAS_GEHT.hinweis}</p>
            </div>
            <div>
              <p className={styles.rulesLead}>Fünf Fragen führen dich durch dein Gesuch:</p>
              <ol className={styles.fiveQuestions}>
                {WAS_GEHT.fragen.map(f => (
                  <li key={f}>{f}</li>
                ))}
              </ol>
              <p className={styles.rulesSmall}>{WAS_GEHT.nichtErlaubt}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. ABLAUF AUS SICHT BEIDER SEITEN ── */}
      <ProcessSection />

      {/* ── 4. WIR SCHAUEN HIN ── */}
      <section className={styles.whyQuestions} id="wir-schauen-hin">
        <div className={styles.inner}>
          <div className={styles.whyGrid}>
            <div className={styles.whyText}>
              <p className={styles.eyebrow}>Wir schauen hin</p>
              <h2>Wer prüft und was dabei geprüft wird</h2>
              <p className={styles.whyIntro}>
                Jedes Gesuch und jede Interessensbekundung wird von einem Menschen gelesen, bevor etwas
                passiert. Wir können nachfragen, einen anderen Weg empfehlen oder ablehnen.
              </p>
              <div className={styles.whyPoints}>
                {PRUEFKRITERIEN.map(p => (
                  <div key={p.titel} className={styles.whyPoint}>
                    <span className={styles.whyCheck}>✓</span>
                    <div>
                      <strong>{p.titel}</strong>
                      <p>{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className={styles.whySmall}>
                Die Basisprüfung umfasst Stammdaten, E-Mail, Telefon und ein persönliches Gespräch. Sie ist
                kein Gütesiegel für Bonität oder Geschäftserfolg.
              </p>
            </div>
            <div className={styles.whyQuote}>
              <blockquote>
                &bdquo;Wir vernetzen Unternehmen und insbesondere die Menschen hinter den Unternehmen
                miteinander.&ldquo;
              </blockquote>
              <div className={styles.whyAuthor}>
                <strong>Jan Thomsen</strong>
                <span>Easy B2B</span>
                <Link href="/ueber-uns" className={styles.whyAuthorLink}>Wer dahintersteht →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. PERSÖNLICHE BEGEGNUNG ── */}
      <section className={styles.meet}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Persönlich kennenlernen</p>
          <h2>Manchmal hilft ein Gesicht mehr als jede Anzeige</h2>
          <p className={styles.sectionIntro}>
            Neben dem Marktplatz gibt es Online-Kennenlernen und Treffen vor Ort, zum Beispiel ein
            Business-Speed-Dating oder „Hotdog trifft Currywurst“. Passt ein Termin zu deinem Gesuch, weisen
            wir dich darauf hin. Ob du dich dort vorstellst, entscheidest du.
          </p>
          <Link href="/events" className="more">Aktuelle Termine ansehen →</Link>
        </div>
      </section>

      {/* ── 6. KURZE ANTWORTEN ── */}
      <section className={styles.faq}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Kurz gefragt</p>
          <h2>Was du vorher wissen solltest</h2>
          <div className={styles.faqList}>
            {HOME_FAQ.map(f => (
              <FAQItem key={f.frage} frage={f.frage} antwort={f.antwort} />
            ))}
          </div>
        </div>
      </section>

      {/* ── ERNEUT ZUM GESUCH ── */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaInner}>
          <h2>Wen suchst du?</h2>
          <p>
            Beschreib uns dein Vorhaben in deinen eigenen Worten, auf Deutsch oder Dänisch. Den Rest klären
            wir gemeinsam.
          </p>
          <div className={styles.ctaBtns}>
            <Link href="/anfrage-einreichen" className="btn-amber">
              Gesuch kostenlos aufgeben →
            </Link>
            <Link
              href="/marktplatz"
              className="btn-outline"
              style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}
            >
              Gesuche ansehen
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
