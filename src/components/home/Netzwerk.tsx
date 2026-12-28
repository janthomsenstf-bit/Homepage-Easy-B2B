// Hintergrund für das Startbild: ein Netz aus Punkten und Linien wie Synapsen.
// An einigen Knoten laufen mehrere Linien zusammen. Hier entsteht Vernetzung.
// Die Punkte werden mit festem Startwert erzeugt, damit Server und Browser dasselbe Bild zeigen.
import styles from './Netzwerk.module.css'

type P = { x: number; y: number; r: number }

function zufall(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const B = 1440
const H = 760

function erzeugeNetz() {
  const rnd = zufall(20261228)
  const punkte: P[] = []
  const spalten = 16
  const zeilen = 8
  for (let i = 0; i < spalten; i++) {
    for (let j = 0; j < zeilen; j++) {
      punkte.push({
        x: (i + 0.5) * (B / spalten) + (rnd() - 0.5) * 70,
        y: (j + 0.5) * (H / zeilen) + (rnd() - 0.5) * 70,
        r: 1.6 + rnd() * 1.6,
      })
    }
  }

  const abstand = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y)
  const kanten = new Set<string>()
  const linien: [number, number][] = []
  const verbinde = (a: number, b: number) => {
    const k = a < b ? `${a}-${b}` : `${b}-${a}`
    if (a === b || kanten.has(k)) return
    kanten.add(k)
    linien.push([a, b])
  }

  // Jeder Punkt mit seinen zwei nächsten Nachbarn
  punkte.forEach((p, i) => {
    punkte
      .map((q, j) => ({ j, d: abstand(p, q) }))
      .filter(o => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(o => verbinde(i, o.j))
  })

  // Knotenpunkte, an denen viele Linien zusammenlaufen
  const knoten = [21, 37, 58, 74, 90, 109].filter(k => k < punkte.length)
  const knotenLinien: [number, number][] = []
  knoten.forEach(k => {
    punkte
      .map((q, j) => ({ j, d: abstand(punkte[k], q) }))
      .filter(o => o.j !== k && o.d < 260)
      .sort((a, b) => a.d - b.d)
      .slice(0, 7)
      .forEach(o => {
        verbinde(k, o.j)
        knotenLinien.push([k, o.j])
      })
  })
  // Zwei Knoten direkt verbinden: die Brücke über die Grenze
  for (let i = 0; i < knoten.length - 1; i += 2) knotenLinien.push([knoten[i], knoten[i + 1]])

  return { punkte, linien, knoten, knotenLinien }
}

const NETZ = erzeugeNetz()

export default function Netzwerk() {
  const { punkte, linien, knoten, knotenLinien } = NETZ
  return (
    <svg
      className={styles.netz}
      viewBox={`0 0 ${B} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g className={styles.linien}>
        {linien.map(([a, b]) => (
          <line key={`l${a}-${b}`} x1={punkte[a].x} y1={punkte[a].y} x2={punkte[b].x} y2={punkte[b].y} />
        ))}
      </g>
      <g className={styles.impulse}>
        {knotenLinien.map(([a, b], i) => (
          <line
            key={`i${a}-${b}-${i}`}
            x1={punkte[a].x}
            y1={punkte[a].y}
            x2={punkte[b].x}
            y2={punkte[b].y}
            style={{ animationDelay: `${(i % 9) * 0.7}s` }}
          />
        ))}
      </g>
      <g className={styles.punkte}>
        {punkte.map((p, i) => (
          <circle key={`p${i}`} cx={p.x} cy={p.y} r={p.r} />
        ))}
      </g>
      <g>
        {knoten.map((k, i) => (
          <g key={`k${k}`}>
            <circle className={styles.knotenHalo} cx={punkte[k].x} cy={punkte[k].y} r={16} style={{ animationDelay: `${i * 0.9}s` }} />
            <circle className={i % 2 ? styles.knotenNavy : styles.knotenGold} cx={punkte[k].x} cy={punkte[k].y} r={6} />
          </g>
        ))}
      </g>
    </svg>
  )
}
