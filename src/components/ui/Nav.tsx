'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import styles from './Nav.module.css'

// Sprungmarken auf der Startseite (One-Pager)
const links = [
  { href: '/#ideen',       label: 'Ideen' },
  { href: '/#ablauf',      label: 'So läuft es' },
  { href: '/#begegnungen', label: 'Begegnungen' },
  { href: '/#ueber-uns',   label: 'Über uns' },
]

export function Logo({ light = false }: { light?: boolean }) {
  // Wortmarke: Schriftzug, darunter ein feiner Faden von Rot (Dänemark) zu Gold (Deutschland).
  return (
    <span className={`${styles.logoMark} ${light ? styles.logoLight : ''}`}>
      <span className={styles.logoText}>
        Easy <span className={styles.logoB2B}>B2B</span>
      </span>
      <svg className={styles.logoFaden} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
        <path d="M4 3.5 Q50 11 96 3.5" fill="none" stroke="currentColor" strokeOpacity="0.5"
          strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
        <circle cx="4" cy="3.5" r="2.6" fill="#C8102E" />
        <circle cx="96" cy="3.5" r="2.6" className={styles.logoPunkt} />
      </svg>
    </span>
  )
}

function PersonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" strokeLinecap="round" />
    </svg>
  )
}

function AbmeldenIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4" strokeLinecap="round" />
      <path d="M10 16l-4-4 4-4M6 12h10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Nav() {
  const path = usePathname()
  const { data: session, status } = useSession()
  const angemeldet = status === 'authenticated'
  const [offen, setOffen] = useState(false)
  const bereich = session?.user?.rolle === 'operator' ? '/dashboard' : '/mein-bereich'

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="Easy B2B, zur Startseite">
          <Logo />
        </Link>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={offen}
          aria-controls="hauptmenue"
          onClick={() => setOffen(o => !o)}
        >
          <span className={styles.srOnly}>Menü</span>
          <span aria-hidden="true">{offen ? '✕' : '☰'}</span>
        </button>

        <nav id="hauptmenue" aria-label="Hauptmenü" className={`${styles.links} ${offen ? styles.open : ''}`}>
          {links.map(l => (
            <Link key={l.href} href={l.href} className={styles.link} onClick={() => setOffen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={`${styles.actions} ${offen ? styles.open : ''}`}>
          <Link
            href="/marktplatz"
            className={`${styles.markt} ${path?.startsWith('/marktplatz') ? styles.marktAktiv : ''}`}
            onClick={() => setOffen(false)}
          >
            Marktplatz
          </Link>
          <Link href="/anfrage-einreichen" className={styles.cta} onClick={() => setOffen(false)}>
            Gesuch aufgeben →
          </Link>
          {angemeldet ? (
            <>
              <Link
                href={bereich}
                className={`${styles.konto} ${styles.kontoAn} ${path?.startsWith(bereich) ? styles.kontoAktiv : ''}`}
                title="Mein Easy B2B"
                aria-label="Mein Easy B2B"
              >
                <PersonIcon />
                <span className={styles.kontoText}>Mein Easy B2B</span>
              </Link>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/' })}
                className={styles.konto}
                title="Abmelden"
                aria-label="Abmelden"
              >
                <AbmeldenIcon />
                <span className={styles.kontoText}>Abmelden</span>
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className={`${styles.konto} ${path === '/login' ? styles.kontoAktiv : ''}`}
              title="Anmelden"
              aria-label="Anmelden"
            >
              <PersonIcon />
              <span className={styles.kontoText}>Anmelden</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
