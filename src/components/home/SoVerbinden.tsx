'use client'

import { useEffect, useRef, useState } from 'react'
import { Flagge } from '@/components/ui/Flagge'
import Icon from '@/components/ui/Icon'
import s from './SoVerbinden.module.css'

// Die Animation zeigt in drei Szenen, was Easy B2B tut: prüfen, anonym zeigen, bei Ja + Ja verbinden.
// Jeder Schritt ist ein Zustand, die Bewegung dazwischen macht das CSS.
const DAUER = [900, 1300, 2000, 1700, 2100, 1300, 1300, 4000]
const ENDE = DAUER.length - 1

const SZENEN = [
  { titel: 'Persönlich geprüft', text: 'jedes Gesuch, jede Antwort', icon: 'lupe', ab: 0, bis: 2 },
  { titel: 'Anonym veröffentlicht', text: 'ohne Namen und Kontaktdaten', icon: 'schloss', ab: 3, bis: 4 },
  { titel: 'Kontakt bei Ja + Ja', text: 'erst wenn beide zustimmen', icon: 'haken', ab: 5, bis: 7 },
] as const

function Zeichen({ name, groesse = 22 }: { name: 'lupe' | 'schloss' | 'haken'; groesse?: number }) {
  return (
    <svg width={groesse} height={groesse} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {name === 'lupe' && <><circle cx="11" cy="11" r="7" /><path d="M21 21l-5-5" /></>}
      {name === 'schloss' && <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 018 0v3" /></>}
      {name === 'haken' && <path d="M5 12l4 4 10-10" />}
    </svg>
  )
}

/** Brustbild. Über dem farbigen Bild liegt eine graue Silhouette, solange die Person unbekannt ist. */
function Person({ art, bekannt }: { art: 'a' | 'b'; bekannt: boolean }) {
  const haar = art === 'a' ? 'M27 42C24 20 38 14 50 14S76 20 73 42L75 62H66V40Q52 40 46 30Q42 40 34 42V62H25Z' : 'M31 40Q28 17 50 16Q72 17 69 40Q66 30 58 29Q44 32 36 29Q32 32 31 40Z'
  return (
    <svg viewBox="0 0 100 100" className={s.person} aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill={art === 'a' ? '#F3E6CB' : '#DCE6EE'} />
      <path d="M14 84.7Q20 68 50 68T86 84.7A50 50 0 0 1 14 84.7Z" fill={art === 'a' ? '#13233F' : '#B5732E'} />
      <path d="M42 58H58V70Q50 78 42 70Z" fill="#E7B98F" />
      <ellipse cx="50" cy="44" rx="17" ry="20" fill="#F2CBA4" />
      <path d={haar} fill={art === 'a' ? '#8A5A2B' : '#3A2A20'} />
      <circle cx="43.5" cy="45" r="2" fill="#13233F" /><circle cx="56.5" cy="45" r="2" fill="#13233F" />
      <path d="M43 53Q50 59 57 53" stroke="#13233F" strokeWidth="2" fill="none" strokeLinecap="round" />
      <g className={bekannt ? s.weg : s.silhouette}>
        <circle cx="50" cy="50" r="50" fill="#E6E0D2" />
        <path d="M14 84.7Q20 68 50 68T86 84.7A50 50 0 0 1 14 84.7Z" fill="#B9B09C" />
        <circle cx="50" cy="42" r="20" fill="#B9B09C" />
      </g>
    </svg>
  )
}

export default function SoVerbinden() {
  const [schritt, setSchritt] = useState(0)
  const [runde, setRunde] = useState(0)
  const [pause, setPause] = useState(false)
  const [sichtbar, setSichtbar] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Wer weniger Bewegung eingestellt hat, sieht das fertige Bild und kann selbst starten.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setSchritt(ENDE); setPause(true) }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(e => setSichtbar(e[e.length - 1].isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (pause || !sichtbar) return
    const t = setTimeout(() => {
      if (schritt === ENDE) setRunde(r => r + 1)
      setSchritt(schritt === ENDE ? 0 : schritt + 1)
    }, DAUER[schritt])
    return () => clearTimeout(t)
  }, [schritt, pause, sichtbar])

  // Jede Runde wechselt die Richtung, denn gesucht wird auf beiden Seiten.
  const [von, nach] = runde % 2 ? (['de', 'dk'] as const) : (['dk', 'de'] as const)
  const verbunden = schritt === ENDE

  return (
    <div className={s.bereich} ref={ref}>
      <div className={s.rahmen}>
        <div
          className={s.buehne} data-schritt={schritt} role="img"
          aria-label="Animation: Dein Gesuch geht an Easy B2B und wird dort geprüft. Danach erscheint es ohne Namen auf der anderen Seite der Grenze. Jemand sagt Ja, du sagst Ja, und ihr lernt euch kennen."
        >
          <span className={s.grenze} />
          <span className={`${s.linie} ${s.linieLinks}`} /><span className={`${s.linie} ${s.linieRechts}`} />

          <div className={`${s.seite} ${s.links}`}>
            <span className={s.kopf}><Person art={runde % 2 ? 'b' : 'a'} bekannt /><span className={`${s.ja} ${schritt >= 6 ? s.da : ''}`}>Ja</span></span>
            <span className={s.name}><Flagge land={von} hoehe={12} />Du suchst</span>
          </div>

          <div className={`${s.seite} ${s.rechts}`}>
            <span className={s.kopf}>
              <span className={`${s.neben} ${s.nebenA}`}><Person art="a" bekannt={false} /></span>
              <span className={`${s.neben} ${s.nebenB}`}><Person art="b" bekannt={false} /></span>
              <span className={`${s.ring} ${schritt >= 4 ? s.da : ''}`} />
              <Person art={runde % 2 ? 'a' : 'b'} bekannt={verbunden} />
              <span className={`${s.ja} ${schritt >= 5 ? s.da : ''}`}>Ja</span>
            </span>
            <span className={s.name}><Flagge land={nach} hoehe={12} />{verbunden ? 'Passt zu dir' : 'Wer passt?'}</span>
          </div>

          <div className={s.mitte}>
            <span className={`${s.handschlag} ${verbunden ? s.da : ''}`}><Icon name="handschlag" groesse={38} /></span>
            <span className={s.marke}>Easy B2B</span>
          </div>

          <div className={s.zettel}>
            <span className={s.zettelKopf}>Gesuch</span>
            <span className={s.zettelName}>
              <span>Deine Firma</span>
              <span className={`${s.balken} ${schritt >= 3 ? s.da : ''}`}><Zeichen name="schloss" groesse={12} />anonym</span>
            </span>
            <i /><i />
            <span className={`${s.stempel} ${schritt >= 3 ? s.da : ''}`}><Zeichen name="haken" groesse={16} /></span>
            <span className={`${s.lupe} ${schritt === 2 ? s.da : ''}`}><Zeichen name="lupe" groesse={46} /></span>
          </div>
        </div>
        <button type="button" className={s.pause} onClick={() => setPause(p => !p)} aria-label={pause ? 'Animation abspielen' : 'Animation anhalten'}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            {pause ? <path d="M2.5 1l8 5-8 5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
          </svg>
        </button>
      </div>

      <ul className={s.texte}>
        {SZENEN.map(x => (
          <li key={x.titel} className={schritt >= x.ab && schritt <= x.bis ? s.aktiv : undefined}>
            <span className={s.zeichen}><Zeichen name={x.icon} /></span>
            <div><strong>{x.titel}</strong><span>{x.text}</span></div>
          </li>
        ))}
      </ul>
    </div>
  )
}
