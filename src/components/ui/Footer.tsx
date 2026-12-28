import Link from 'next/link'
import { SITE } from '@/lib/content'
import { Logo } from './Nav'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link href="/" aria-label="Easy B2B, zur Startseite" className={styles.logo}>
            <Logo light />
          </Link>
          <p className={styles.claim}>Unternehmen aus Deutschland und Dänemark persönlich zusammenbringen.</p>
        </div>
        <div className={styles.col}>
          <span className={styles.colTitle}>Gesuche</span>
          <Link href="/marktplatz" className={styles.link}>Marktplatz</Link>
          <Link href="/anfrage-einreichen" className={styles.link}>Gesuch aufgeben</Link>
          <Link href="/so-funktioniert-es" className={styles.link}>So funktioniert es</Link>
          <Link href="/#fragen" className={styles.link}>Häufige Fragen</Link>
        </div>
        <div className={styles.col}>
          <span className={styles.colTitle}>Mehr erfahren</span>
          <Link href="/events" className={styles.link}>Veranstaltungen</Link>
          <Link href="/typisch" className={styles.link}>Typisch deutsch, typisch dänisch</Link>
          <Link href="/ueber-uns" className={styles.link}>Über uns</Link>
        </div>
        <div className={styles.col}>
          <span className={styles.colTitle}>Kontakt</span>
          <Link href="/kontakt" className={styles.link}>Kontaktformular</Link>
          <a href={`mailto:${SITE.email}`} className={styles.link}>{SITE.email}</a>
          <Link href="/login" className={styles.link}>Anmelden</Link>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© 2026 Easy B2B · Deutschland ⟷ Dänemark</span>
        <span className={styles.legal}>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <span title="Die dänische Fassung folgt">Dansk (folgt)</span>
        </span>
      </div>
    </footer>
  )
}
