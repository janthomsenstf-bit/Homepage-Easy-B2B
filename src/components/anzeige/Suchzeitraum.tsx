import type { CSSProperties } from 'react'
import Icon from '@/components/ui/Icon'
import s from './Suchzeitraum.module.css'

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

/** Zeitraum, in dem ein Partner gesucht wird: zwei Kalenderblätter, eine Monatsleiste und was danach kommt. */
export default function Suchzeitraum({ ab, bis, danach, farbe }: { ab: string; bis: string; danach: string; farbe: string }) {
  const a = lies(ab)
  const b = lies(bis)
  const anzahl = (b.jahr - a.jahr) * 12 + b.monat - a.monat + 1
  const start = Date.UTC(a.jahr, a.monat, 1)
  const ganz = Date.UTC(a.jahr, a.monat + anzahl, 1) - start
  const monate = Array.from({ length: anzahl }, (_, i) => {
    const laenge = Date.UTC(a.jahr, a.monat + i + 1, 1) - Date.UTC(a.jahr, a.monat + i, 1)
    return { name: MONATE[(a.monat + i) % 12].slice(0, 3), breite: (laenge / ganz) * 100 }
  })
  const links = ((a.zeit - start) / ganz) * 100
  const rechts = 100 - ((b.zeit + TAG - start) / ganz) * 100
  return (
    <div style={{ '--art': farbe } as CSSProperties}>
      <div className={s.blaetter}>
        <Blatt wann="Ab" datum={ab} />
        <p className={s.dauer}><strong>{Math.round((b.zeit - a.zeit) / TAG / 7)}</strong> Wochen</p>
        <Blatt wann="Bis" datum={bis} />
      </div>
      <div className={s.leiste} aria-hidden="true">
        <div className={s.bahn}><span className={s.aktiv} style={{ left: `${links}%`, right: `${rechts}%` }} /></div>
        <div className={s.monate}>{monate.map(m => <span key={m.name} style={{ width: `${m.breite}%` }}>{m.name}</span>)}</div>
      </div>
      <p className={s.danach}><Icon name="handschlag" groesse={20} /><span><strong>Danach:</strong> {danach}</span></p>
    </div>
  )
}
