import { BUNDESLAENDER } from '@/lib/deutschlandkarte'
import s from './DeutschlandKarte.module.css'

type Fahne = { name: string; x: number; y: number; breite: number; hoehe?: number; links?: boolean }
/** Ganzes Bundesland: Fläche eingefärbt, Fähnchen mit dem Namen des Landes. Kürzel z. B. „SH“. */
export type KartenLand = Fahne & { kuerzel: string }
/** Nur eine Stadt mit Umgebung: gestrichelter Kreis, Fähnchen mit dem Namen der Stadt. Das Land bleibt grau. */
export type KartenStadt = Fahne

function Nadel({ n, stadt }: { n: Fahne; stadt?: boolean }) {
  const r = n.links ? -1 : 1
  const oben = n.y - (n.hoehe ?? 42)
  const ende = n.x + r * n.breite
  return (
    <g className={stadt ? s.nadelStadt : s.nadelLand}>
      <ellipse cx={n.x} cy={n.y} rx="5" ry="2.4" className={s.schatten} />
      <path d={`M${n.x} ${oben}H${ende}l${-r * 6} 12l${r * 6} 12H${n.x}Z`} className={s.fahne} />
      <path d={`M${n.x} ${n.y}V${oben - 2}`} className={s.stab} />
      <circle cx={n.x} cy={oben - 3} r="3.4" className={s.kopf} />
      <text x={(n.x + ende) / 2 - r * 1.5} y={oben + 17.5} textAnchor="middle">{n.name}</text>
    </g>
  )
}

/** Deutschlandkarte, die ganze Bundesländer und einzelne Städte sichtbar unterscheidet. */
export default function DeutschlandKarte({ laender, staedte }: { laender: KartenLand[]; staedte: KartenStadt[] }) {
  const beschreibung = [
    laender.length && `Ganze Bundesländer: ${laender.map(l => l.name).join(', ')}.`,
    staedte.length && `Nur Stadt und Umgebung: ${staedte.map(l => l.name).join(', ')}.`,
  ].filter(Boolean).join(' ')
  return (
    <svg viewBox="0 -16 300 415" className={s.karte} role="img" aria-label={`Deutschlandkarte. ${beschreibung}`}>
      {Object.entries(BUNDESLAENDER).map(([k, d]) => (
        <path key={k} d={d} fillRule="evenodd" className={laender.some(l => l.kuerzel === k) ? s.gesucht : s.land} />
      ))}
      {staedte.map(n => <circle key={n.name} cx={n.x} cy={n.y} r="17" className={s.umkreis} />)}
      {staedte.map(n => <Nadel key={n.name} n={n} stadt />)}
      {laender.map(n => <Nadel key={n.name} n={n} />)}
    </svg>
  )
}
