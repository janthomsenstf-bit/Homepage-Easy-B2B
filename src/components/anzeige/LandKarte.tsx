import { BUNDESLAENDER } from '@/lib/deutschlandkarte'
import { DK_REGIONEN } from '@/lib/daenemarkkarte'
import type { Fahne } from '@/lib/musteranzeigen/typ'
import s from './LandKarte.module.css'

const KARTEN = {
  de: { name: 'Deutschlandkarte', gebiete: 'Ganze Bundesländer', formen: BUNDESLAENDER, viewBox: '0 -16 300 415' },
  dk: { name: 'Dänemarkkarte', gebiete: 'Ganze Regionen', formen: DK_REGIONEN, viewBox: '0 -8 300 248' },
}

/** Ganzes Bundesland oder ganze Region: Fläche eingefärbt, Fähnchen mit dem Namen. Kürzel z. B. „SH“. */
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

/** Karte von Deutschland oder Dänemark, die ganze Gebiete und einzelne Städte sichtbar unterscheidet. */
export default function LandKarte({ land, laender, staedte }: { land: 'de' | 'dk'; laender: KartenLand[]; staedte: KartenStadt[] }) {
  const k = KARTEN[land]
  const beschreibung = [
    laender.length && `${k.gebiete}: ${laender.map(l => l.name).join(', ')}.`,
    staedte.length && `Nur Stadt und Umgebung: ${staedte.map(l => l.name).join(', ')}.`,
  ].filter(Boolean).join(' ')
  return (
    <svg viewBox={k.viewBox} className={s.karte} role="img" aria-label={`${k.name}. ${beschreibung}`}>
      {Object.entries(k.formen).map(([id, d]) => (
        <path key={id} d={d} fillRule="evenodd" className={laender.some(l => l.kuerzel === id) ? s.gesucht : s.land} />
      ))}
      {staedte.map(n => <circle key={n.name} cx={n.x} cy={n.y} r="17" className={s.umkreis} />)}
      {staedte.map(n => <Nadel key={n.name} n={n} stadt />)}
      {laender.map(n => <Nadel key={n.name} n={n} />)}
    </svg>
  )
}
