'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import styles from './Nav.module.css'

// Sprungmarken auf der Startseite (One-Pager)
const links = [
  { href: '/#fuer-wen',    label: 'Für wen' },
  { href: '/#gesuche',     label: 'Gesuche' },
  { href: '/#ablauf',      label: 'So läuft es' },
  { href: '/#pruefung',    label: 'Wir schauen hin' },
  { href: '/#begegnungen', label: 'Begegnungen' },
  { href: '/#ueber-uns',   label: 'Über uns' },
  { href: '/#fragen',      label: 'Fragen' },
]

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`${styles.logoMark} ${light ? styles.logoLight : ''}`}>
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <circle cx="11" cy="17" r="9" fill="#C8102E" />
        <circle cx="23" cy="17" r="9" fill="none" stroke={light ? '#FFFFFF' : '#13233F'} strokeWidth="2.5" />
      </svg>
      <span>Easy B2B</span>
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
