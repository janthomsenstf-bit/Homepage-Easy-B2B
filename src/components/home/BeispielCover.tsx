import { COVER_FARBEN, titelTeilen } from '@/lib/ideen'
import styles from './BeispielKachel.module.css'

// Kleine, feste Zufallsfolge aus dem Titel, damit jedes Cover seine eigene „Gesprächswelle“ hat.
function welle(text: string, n = 44) {
  let h = 0
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0
  const werte: number[] = []
  for (let i = 0; i < n; i++) {
    h = (h * 1103515245 + 12345) >>> 0
    const r = (h >>> 16) / 65535
    // in der Mitte höher, zu den Rändern flacher: zwei Stimmen, die sich treffen
    const huelle = Math.sin((Math.PI * (i + 0.5)) / n)
    werte.push(0.12 + huelle * (0.25 + r * 0.75))
  }
  return werte
}

/** Titelbild einer Beispiel-Kachel: Farbe der Branche, großer Titel, Gesprächswelle, Wortmarke. */
export default function BeispielCover({
  titel, brancheKey, emoji, gross = false, umgekehrt = false,
}: { titel: string; brancheKey: string; emoji: string; gross?: boolean; umgekehrt?: boolean }) {
  const basis = COVER_FARBEN[brancheKey] ?? COVER_FARBEN.dienstleistung
  // Zweite Variante je Branche, damit die Kacheln nicht alle gleich aussehen:
  // helle Branchen bekommen ein dunkles Cover, dunkle ein helles.
  const hell = basis.text !== '#FFFFFF'
  const f = !umgekehrt
    ? basis
    : hell
      ? { bg: '#13233F', text: '#FFFFFF', akzent: basis.akzent === '#C8102E' ? '#F2A7B5' : '#E3C88E' }
      : { bg: '#F6F3EC', text: '#13233F', akzent: '#9A6B1E' }
  const gid = `w-${brancheKey}-${umgekehrt ? 'u' : 'n'}`
  const { wer, was } = titelTeilen(titel)
  const balken = welle(titel)
  const n = balken.length

  return (
    <div
      className={`${styles.cover} ${gross ? styles.coverGross : ''}`}
      style={{ background: f.bg, color: f.text }}
      aria-hidden="true"
    >
      <span className={styles.coverEmoji}>{emoji}</span>
      <div className={styles.coverText}>
        <strong>{wer}</strong>
        {was && <span>{was}</span>}
      </div>
      <svg className={styles.coverWelle} viewBox={`0 0 ${n * 6} 60`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={gid} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#C8102E" />
            <stop offset="1" stopColor={f.akzent === '#C8102E' ? '#9A6B1E' : f.akzent} />
          </linearGradient>
        </defs>
        {balken.map((v, i) => (
          <rect
            key={i}
            x={i * 6 + 1.5}
            y={30 - v * 28}
            width="2.4"
            height={v * 56}
            rx="1.2"
            fill={`url(#${gid})`}
          />
        ))}
      </svg>
      <span className={styles.coverMarke}>
        Easy <b style={{ color: f.akzent === '#C8102E' ? '#9A6B1E' : f.akzent }}>B2B</b>
      </span>
    </div>
  )
}
