import type { CSSProperties } from 'react'
import Icon from '@/components/ui/Icon'
import s from './Zeitrahmen.module.css'

const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
const TAG = 86400000

/** „15.01.2027“ lesen. UTC, damit Server und Browser dasselbe rechnen. */
function lies(datum: string) {
  const [tag, monat, jahr] = datum.split('.').map(Number)
  return { tag, monat: monat - 1, jahr, zeit: Date.UTC(jahr, monat - 1, tag) }
}

function Blatt({ wann, datum }: { wann: string; datum: string }) {
  const d = lies(datum)
  return (
    <div className={s.spalte}>
      <span className={s.wann}>{wann}</span>
      <div className={s.blatt}>
        <span className={s.monat}>{MONATE[d.monat]}</span>
        <span className={s.tag}>{d.tag}</span>
        <span className={s.jahr}>{d.jahr}</span>
      </div>
    </div>
  )
}

/**
 * Zeitlicher Rahmen der Zusammenarbeit. Ohne „bis“ ist das Ende offen (z. B. Vertrieb),
 * mit „bis“ ist sie befristet (z. B. eine Baustelle).
 */
export default function Zeitrahmen({ ab, bis, hinweis, farbe }: { ab: string; bis?: string; hinweis: string; farbe: string }) {
  const a = lies(ab)
  const b = bis ? lies(bis) : null
  // Mindestens drei Monate zeigen, bei kurzen Zeiträumen je einen davor und danach. Offenes Ende: fünf Monate.
  const dauer = b ? (b.jahr - a.jahr) * 12 + b.monat - a.monat + 1 : 5
  const rand = dauer < 3 ? 1 : 0
  const anzahl = dauer + 2 * rand
  const monat1 = a.monat - rand
  const start = Date.UTC(a.jahr, monat1, 1)
  const ganz = Date.UTC(a.jahr, monat1 + anzahl, 1) - start
  const monate = Array.from({ length: anzahl }, (_, i) => {
    const laenge = Date.UTC(a.jahr, monat1 + i + 1, 1) - Date.UTC(a.jahr, monat1 + i, 1)
    return { name: MONATE[(monat1 + i + 12) % 12].slice(0, 3), breite: (laenge / ganz) * 100 }
  })
  const links = ((a.zeit - start) / ganz) * 100
  const rechts = b ? 100 - ((b.zeit + TAG - start) / ganz) * 100 : 0
  return (
    <div style={{ '--art': farbe } as CSSProperties}>
      <div className={s.blaetter}>
        <Blatt wann="Ab" datum={ab} />
        {b && bis ? (
          <>
            <p className={s.dauer}><strong>{Math.round((b.zeit + TAG - a.zeit) / TAG / 7)}</strong> Wochen</p>
            <Blatt wann="Bis" datum={bis} />
          </>
        ) : (
          <p className={s.offen}><strong>Ende offen</strong>Gern für viele Jahre.</p>
        )}
      </div>
      <div className={s.leiste} aria-hidden="true">
        <div className={`${s.bahn} ${b ? '' : s.bahnOffen}`}>
          <span className={`${s.aktiv} ${b ? '' : s.aktivOffen}`} style={{ left: `${links}%`, right: `${rechts}%` }} />
        </div>
        <div className={s.monate}>{monate.map(m => <span key={m.name} style={{ width: `${m.breite}%` }}>{m.name}</span>)}</div>
      </div>
      <p className={s.hinweis}><Icon name="handschlag" groesse={20} /><span>{hinweis}</span></p>
    </div>
  )
}
