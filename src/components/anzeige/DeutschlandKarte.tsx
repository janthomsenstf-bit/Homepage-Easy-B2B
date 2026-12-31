import { BUNDESLAENDER } from '@/lib/deutschlandkarte'
import s from './DeutschlandKarte.module.css'

export type Nadel = { name: string; x: number; y: number; breite: number; hoehe?: number; links?: boolean; spaeter?: boolean }

/** Deutschlandkarte mit hervorgehobenen Bundesländern und Nadeln mit Fähnchen. Länder als Kürzel, z. B. „HH“. */
export default function DeutschlandKarte({ start, spaeter, nadeln, beschreibung }: {
  start: string[]; spaeter: string[]; nadeln: Nadel[]; beschreibung: string
}) {
  const klasse = (k: string) => (start.includes(k) ? s.start : spaeter.includes(k) ? s.spaeter : s.land)
  return (
    <svg viewBox="0 -16 300 415" className={s.karte} role="img" aria-label={beschreibung}>
      {Object.entries(BUNDESLAENDER).map(([k, d]) => <path key={k} d={d} fillRule="evenodd" className={klasse(k)} />)}
      {nadeln.map(n => {
        const r = n.links ? -1 : 1
        const oben = n.y - (n.hoehe ?? 42)
        const ende = n.x + r * n.breite
        return (
          <g key={n.name} className={n.spaeter ? s.nadelSpaeter : s.nadel}>
            <ellipse cx={n.x} cy={n.y} rx="5" ry="2.4" className={s.schatten} />
            <path d={`M${n.x} ${oben}H${ende}l${-r * 6} 12l${r * 6} 12H${n.x}Z`} className={s.fahne} />
            <path d={`M${n.x} ${n.y}V${oben - 2}`} className={s.stab} />
            <circle cx={n.x} cy={oben - 3} r="3.4" className={s.kopf} />
            <text x={(n.x + ende) / 2 - r * 1.5} y={oben + 17.5} textAnchor="middle">{n.name}</text>
          </g>
        )
      })}
    </svg>
  )
}
