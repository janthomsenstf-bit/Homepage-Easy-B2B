'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import styles from './Nav.module.css'

// Sprungmarken auf der Startseite (One-Pager)
const links = [
  { href: '/#fuer-wen',    label: 'Für wen' },
  { href: '/marktplatz',   label: 'Gesuche' },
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
          {angemeldet ? (
            <>
              <Link
                href={bereich}
                className={`${styles.login} ${path?.startsWith(bereich) ? styles.active : ''}`}
              >
                Mein Easy B2B
              </Link>
              <button type="button" onClick={() => signOut({ callbackUrl: '/' })} className={styles.logout}>
                Abmelden
              </button>
            </>
          ) : (
            <Link href="/login" className={`${styles.login} ${path === '/login' ? styles.active : ''}`}>
              Anmelden
            </Link>
          )}
          <Link href="/anfrage-einreichen" className={styles.cta}>
            Gesuch aufgeben →
          </Link>
        </div>
      </div>
    </header>
  )
}
