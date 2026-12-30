import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import BeispielCover from '@/components/home/BeispielCover'
import BeispielKachel from '@/components/home/BeispielKachel'
import Mitbringen from '@/components/home/Mitbringen'
import { ALLE_BEISPIELE } from '@/lib/ideen'
import k from '@/components/home/BeispielKachel.module.css'
import styles from './page.module.css'

export function generateStaticParams() {
  return ALLE_BEISPIELE.map(b => ({ slug: b.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const b = ALLE_BEISPIELE.find(x => x.slug === params.slug)
  return {
    title: b ? `${b.titel} – Beispielgesuch | Easy B2B` : 'Beispielgesuch | Easy B2B',
    description: b?.ziel,
  }
}

export default function BeispielSeite({ params }: { params: { slug: string } }) {
  const b = ALLE_BEISPIELE.find(x => x.slug === params.slug)
  if (!b) notFound()
  const weitere = ALLE_BEISPIELE.filter(x => x.branche.key === b.branche.key && x.slug !== b.slug).slice(0, 3)

  return (
    <>
      <Nav />
      <main>
        <section className={styles.kopf}>
          <div className={styles.inner}>
            <Link href="/#ideen" className={styles.zurueck}>
              ← Alle Ideen
            </Link>
            <div className={styles.chips}>
              <span className={styles.chipBeispiel}>Beispielgesuch · erfunden</span>
              <span className={styles.chip}>
                {b.branche.emoji} {b.branche.label}
              </span>
              <span className={styles.chip}>gilt in beide Richtungen</span>
            </div>
            <div className={styles.cover}>
              <BeispielCover titel={b.titel} brancheKey={b.branche.key} gross />
            </div>
          </div>
        </section>

        <section className={styles.inhalt}>
          <div className={`${styles.inner} ${styles.spalten}`}>
            <article className={styles.anzeige}>
              <h1>{b.titel}</h1>
              <dl>
                <div>
                  <dt>Wer wir sind</dt>
                  <dd>{b.wer}</dd>
                </div>
                <div>
                  <dt>Wen wir suchen</dt>
                  <dd>{b.wen}</dd>
                </div>
                <div>
                  <dt>Ziel der Zusammenarbeit</dt>
                  <dd>{b.ziel}</dd>
                </div>
              </dl>
              <Mitbringen brancheKey={b.branche.key} index={b.branche.beispiele.findIndex(x => x.titel === b.titel)} />
              <p className={styles.hinweis}>
                Dieses Gesuch ist ein erfundenes Beispiel. Ein echtes Gesuch auf dem Marktplatz enthält noch mehr: Region,
                Zeitraum und ein paar Sätze über die Menschen dahinter.{' '}
                <Link href="/#ablauf">So sieht ein vollständiges Gesuch aus →</Link>
              </p>
            </article>

            <aside className={styles.seite}>
              <div className={styles.gedanke}>
                <span>Der Gedanke dahinter</span>
                <p>{b.branche.gedanke}</p>
              </div>
              <div className={styles.aktion}>
                <h2>Suchst du etwas Ähnliches?</h2>
                <p>Wähl eine Kategorie und beschreib, wen du suchst. Wir lesen es persönlich und helfen beim Formulieren.</p>
                <Link href="/anfrage-einreichen" className={styles.btnNavy}>
                  Eigenes Gesuch aufgeben →
                </Link>
              </div>
              <div className={styles.aktion}>
                <h2>Kannst du so etwas anbieten?</h2>
                <p>Schau auf dem Marktplatz, wer gerade jemanden wie dich sucht.</p>
                <Link href="/marktplatz" className={styles.btnHell}>
                  Zum Marktplatz →
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {weitere.length > 0 && (
          <section className={styles.weitere}>
            <div className={styles.inner}>
              <h2>
                Mehr aus {b.branche.label}
              </h2>
              <ul className={k.raster}>
                {weitere.map(w => (
                  <li key={w.slug} style={{ display: 'flex' }}>
                    <BeispielKachel b={w} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
