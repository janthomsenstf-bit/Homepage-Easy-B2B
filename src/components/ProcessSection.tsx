'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from './ProcessSection.module.css'

/* ── Content ── */

export const STEPS_SUCHENDE = [
  {
    nr: 1,
    icon: '\u{1F4A1}',
    title: 'Gesuch beschreiben',
    desc: 'Mit einem kostenlosen Konto wählst du eine Kategorie und beantwortest die passenden Fragen: Wen suchst du, was wollt ihr erreichen, was bringst du ein, was muss dein Gegenüber mitbringen, wann geht es los? Auf Deutsch oder Dänisch.',
  },
  {
    nr: 2,
    icon: '\u{1F50E}',
    title: 'Wir schauen persönlich hin',
    desc: 'Wir lesen dein Gesuch, fragen nach, wenn etwas fehlt, und sprechen kurz mit dir. Dann bereiten wir es auf und übersetzen es.',
    trust: 'Prüfung vor Veröffentlichung',
  },
  {
    nr: 3,
    icon: '\u{1F4E1}',
    title: 'Anonym veröffentlicht',
    desc: 'Dein Gesuch erscheint ohne Firmennamen und Kontaktdaten. Zusätzlich gleichen wir es mit unserem vertraulichen Partnerpool ab.',
    trust: 'Kontaktdaten bleiben bei dir',
  },
  {
    nr: 4,
    icon: '\u{1F4CB}',
    title: 'Vorschlag ansehen',
    desc: 'Meldet sich jemand Passendes, siehst du in deinem Bereich eine Karte: Erfahrung, Region, Sprachen, geprüfte Angaben, unsere Einschätzung und offene Fragen. Du kannst kennenlernen, nachfragen oder ablehnen.',
  },
  {
    nr: 5,
    icon: '✅',
    title: 'Beide sagen Ja',
    desc: 'Erst wenn du annimmst, gibt es die Kontaktdaten, und zwar nur im geschützten Bereich. Vor deinem Klick siehst du, ob und was die Vermittlung kostet.',
    trust: 'Keine Überraschungen',
  },
  {
    nr: 6,
    icon: '\u{1F4DE}',
    title: 'Der erste Anruf',
    desc: 'Dein Gegenüber ruft dich innerhalb von drei Tagen an und stellt sich vor. Nach drei Tagen fragen wir bei euch beiden nach, ob es geklappt hat.',
  },
]

export const STEPS_INTERESSENTEN = [
  {
    nr: 1,
    icon: '\u{1F50D}',
    title: 'Gesuch entdecken',
    desc: 'Du findest ein Gesuch auf dem Marktplatz, im Newsletter oder wir sprechen dich gezielt an.',
  },
  {
    nr: 2,
    icon: '✋',
    title: 'Interesse begründen',
    desc: 'Kein Bewerbungsschreiben. Nur: Was passt? Was fehlt noch? Wie sähe dein erster Schritt aus?',
  },
  {
    nr: 3,
    icon: '\u{1F50E}',
    title: 'Kurze Prüfung',
    desc: 'Wir prüfen Stammdaten, E-Mail und Telefon und sprechen kurz mit dir. Das schützt beide Seiten.',
    trust: 'Persönliche Prüfung',
  },
  {
    nr: 4,
    icon: '\u{1F91D}',
    title: 'Deine Zusage',
    desc: 'Du sagst verbindlich zu, innerhalb von drei Tagen nach der Kontaktfreigabe anzurufen und dich vorzustellen. Das ausführliche Gespräch darf später sein.',
    trust: 'Für dich kostenlos',
  },
  {
    nr: 5,
    icon: '\u{1F3AF}',
    title: 'Vorgestellt werden',
    desc: 'Wenn es passt, stellen wir dich dem suchenden Unternehmen vor. Es entscheidet, ob es dich kennenlernen möchte.',
  },
  {
    nr: 6,
    icon: '\u{1F4DE}',
    title: 'Anrufen und loslegen',
    desc: 'Nach der Freigabe findest du die Kontaktdaten in deinem Bereich. Ihr entscheidet selbst, wie es weitergeht. Nach drei Tagen fragen wir kurz nach.',
  },
]

/* ── Types ── */

interface Step {
  nr: number
  icon: string
  title: string
  desc: string
  channels?: string[]
  trust?: string
}

/* ── Sub-component ── */

function StepCard({ step }: { step: Step }) {
  return (
    <div className={styles.stepCard}>
      <div className={styles.stepIcon}>{step.icon}</div>
      <h3 className={styles.stepTitle}>{step.title}</h3>
      <p className={styles.stepDesc}>{step.desc}</p>
      {step.channels && (
        <div className={styles.stepChannels}>
          {step.channels.map(c => (
            <span key={c} className={styles.channelChip}>{c}</span>
          ))}
        </div>
      )}
      {step.trust && (
        <div className={styles.stepTrustBadge}>
          <span className={styles.trustBadgeCheck}>{'✓'}</span>
          {step.trust}
        </div>
      )}
    </div>
  )
}

/* ── Main component ── */

export default function ProcessSection() {
  const [activeTab, setActiveTab] = useState<'suchende' | 'interessenten'>('suchende')

  const steps = activeTab === 'suchende' ? STEPS_SUCHENDE : STEPS_INTERESSENTEN

  return (
    <section className={styles.process}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>So läuft es ab</p>
        <h2 className={styles.heading}>Aus Sicht beider Seiten</h2>
        <p className={styles.intro}>
          Vom Gesuch bis zum ersten Anruf. Kontaktdaten gibt es erst, wenn beide Ja gesagt haben.
        </p>

        {/* Tab Switcher */}
        <div className={styles.tabBar}>
          <button
            className={`${styles.tab} ${activeTab === 'suchende' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('suchende')}
          >
            <span className={styles.tabEmoji}>{'\u{1F50D}'}</span>
            Du suchst jemanden
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'interessenten' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('interessenten')}
          >
            <span className={styles.tabEmoji}>{'\u{1F91D}'}</span>
            Du kannst helfen
          </button>
        </div>

        <p className={styles.tabHint}>
          {activeTab === 'suchende'
            ? 'Du suchst einen Partner, Lieferanten oder Vertrieb auf der anderen Seite der Grenze.'
            : 'Du entdeckst ein Gesuch und möchtest zeigen, dass du passt.'}
        </p>

        {/* Timeline */}
        <div className={styles.timeline} key={activeTab}>
          {steps.map((step, i) => (
            <div
              key={step.nr}
              className={`${styles.step} ${i % 2 === 0 ? styles.stepAlignRight : styles.stepAlignLeft}`}
            >
              <div className={styles.stepCenter}>
                <div className={styles.stepDot}>
                  <span className={styles.stepNr}>{step.nr}</span>
                </div>
              </div>
              <div className={styles.stepCardWrap}>
                <StepCard step={step} />
              </div>
            </div>
          ))}
        </div>

        {/* Trust Bar */}
        <div className={styles.trustBar}>
          <div className={styles.trustItem}>
            <span className={styles.trustCheck}>{'✓'}</span>
            <span>Pers&ouml;nlich gepr&uuml;ft</span>
          </div>
          <div className={styles.trustItem}>
            <span className={styles.trustCheck}>{'✓'}</span>
            <span>Anonym ver&ouml;ffentlicht</span>
          </div>
          <div className={styles.trustItem}>
            <span className={styles.trustCheck}>{'✓'}</span>
            <span>Keine Vermittlungsgarantie, aber ehrliche R&uuml;ckmeldung</span>
          </div>
        </div>

        <div className={styles.processCta}>
          <Link href="/so-funktioniert-es" className="more">
            Ausf&uuml;hrliche Beschreibung des Ablaufs &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}
