import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import styles from './Rechtliches.module.css'

// Rahmen für Impressum und Datenschutz.
// ENTWURF: Die gelb markierten Stellen muss Jan bestätigen, bevor die Seiten online gehen.
export default function Rechtliches({
  titel,
  stand,
  entwurf = true,
  children,
}: {
  titel: string
  stand: string
  entwurf?: boolean
  children: React.ReactNode
}) {
  return (
    <>
      <Nav />
      <main className={styles.wrap}>
        <div className={styles.inner}>
          {entwurf && (
            <div className={styles.entwurf} role="note">
              <strong>Entwurf, noch nicht freigegeben.</strong> Grundlage sind die Texte von 2020. Gelb markierte Stellen
              sind veraltet oder ungeklärt und müssen vor der Veröffentlichung geprüft werden.
            </div>
          )}
          <p className="eyebrow">— Rechtliches</p>
          <h1 className={styles.titel}>{titel}</h1>
          <p className={styles.stand}>Stand: {stand}</p>
          <div className={styles.text}>{children}</div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export function Pruefen({ children }: { children: React.ReactNode }) {
  return <mark className={styles.pruefen}>Prüfen: {children}</mark>
}
