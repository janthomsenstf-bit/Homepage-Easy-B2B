import { bildpaar } from '@/lib/ideen'
import { ZEICHNUNGEN } from '@/lib/zeichnungen'
import styles from './BeispielKachel.module.css'

// Drei Varianten in unseren Farben: Creme, warmes Weiß, Navy.
const VARIANTEN = [
  { bg: '#F6F3EC', linie: '#13233F', akzent: '#E3C88E', faden: '#9A6B1E' },
  { bg: '#13233F', linie: '#FFFFFF', akzent: '#9A6B1E', faden: '#E3C88E' },
  { bg: '#FBFAF7', linie: '#13233F', akzent: '#E3C88E', faden: '#9A6B1E' },
]

function Zeichnung({ name, x, farbe, akzent }: { name: string; x: number; farbe: string; akzent: string }) {
  return (
    <g
      transform={`translate(${x} 38) scale(1.55)`}
      fill="none"
      stroke={farbe}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{
        __html: (ZEICHNUNGEN[name] ?? ZEICHNUNGEN.person).replace(/class="a"/g, `fill="${akzent}"`),
      }}
    />
  )
}

/**
 * Titelbild einer Beispiel-Kachel: links, was das Unternehmen macht, rechts, wen es sucht.
 * Dazwischen die Grenze (gestrichelt) und der Faden aus dem Logo, der beide verbindet.
 */
export default function BeispielCover({
  titel, brancheKey, variante = 0, gross = false,
}: { titel: string; brancheKey: string; variante?: number; gross?: boolean }) {
  const v = VARIANTEN[variante % VARIANTEN.length]
  const [links, rechts] = bildpaar(brancheKey, titel)

  return (
    <div className={`${styles.cover} ${gross ? styles.coverGross : ''}`} style={{ background: v.bg }} aria-hidden="true">
      <svg viewBox="0 0 320 200" className={styles.coverBild} role="presentation">
        {/* Grenze */}
        <path d="M160 22v156" stroke={v.linie} strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 6" />
        {/* Faden von links nach rechts */}
        <path d="M78 160 Q160 196 242 160" fill="none" stroke={v.faden} strokeWidth="1.6" strokeOpacity="0.8" />
        <circle cx="78" cy="160" r="4.5" fill="#C8102E" />
        <circle cx="242" cy="160" r="4.5" fill={v.faden} />
        <Zeichnung name={links} x={28} farbe={v.linie} akzent={v.akzent} />
        <Zeichnung name={rechts} x={193} farbe={v.linie} akzent={v.akzent} />
      </svg>
      <span className={styles.coverMarke} style={{ color: v.linie }}>
        Easy <b style={{ color: v.faden }}>B2B</b>
      </span>
    </div>
  )
}
