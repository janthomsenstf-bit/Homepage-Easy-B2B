'use client'

import { useEffect, useRef, useState } from 'react'
import { RASTER } from '@/lib/kartenraster'
import s from './Kartennetz.module.css'

// Leuchtende Karte von Dänemark und Deutschland. Jede Runde zeigt, was Easy B2B tut:
// prüfen, anonym zeigen, bei Ja + Ja verbinden. Wer auf die Karte tippt, startet ein Gesuch von dort.

type Land = 'dk' | 'de'
type Ort = { x: number; y: number }
type Runde = { a: Ort; b: Ort; nameA: string; nameB: string; kandidaten: Ort[] }

const merc = (lat: number) => (Math.asinh(Math.tan((lat * Math.PI) / 180)) * 180) / Math.PI
const MITTE = merc(52.9)
const ort = (lon: number, lat: number): Ort => ({ x: lon - 10.4, y: merc(lat) - MITTE })

/** Muss zur Erzeugung des Rasters passen: Abstand 0,2 Grad, jede zweite Zeile um einen halben Schritt versetzt. */
function rasterPunkte(land: Land): Ort[] {
  const aus: Ort[] = []
  for (const [j, ...spannen] of RASTER[land]) {
    for (let k = 0; k < spannen.length; k += 2) {
      for (let i = spannen[k]; i <= spannen[k + 1]; i++) {
        aus.push({ x: 5.6 + i * 0.2 + (j % 2) * 0.1 - 10.4, y: merc(57.9) - j * 0.2 - MITTE })
      }
    }
  }
  return aus
}
const PUNKTE = { dk: rasterPunkte('dk'), de: rasterPunkte('de') }

const HUB = ort(6.7, 55.0) // auf Höhe der Grenze, über der Nordsee, damit beide Länder frei bleiben
const HUB_HOEHE = 0.7

// Erfundene Beispiele. Gesucht wird in beide Richtungen.
const BEISPIELE: { von: Land; a: [string, number, number]; b: [string, number, number] }[] = [
  { von: 'dk', a: ['Fischproduzent', 8.6, 56.6], b: ['Vertriebspartner', 10.0, 53.5] },
  { von: 'de', a: ['Maschinenbauer', 9.2, 48.8], b: ['Wartungsbetrieb', 9.9, 57.0] },
  { von: 'dk', a: ['Möbelhändler', 9.45, 55.5], b: ['Tischlerei', 7.7, 51.9] },
  { von: 'de', a: ['Hofkäserei', 10.3, 47.8], b: ['Weinhandlung', 12.3, 55.7] },
  { von: 'dk', a: ['Fensterbauer', 8.95, 56.1], b: ['Montagebetrieb', 12.4, 51.3] },
  { von: 'de', a: ['Zimmerei', 11.0, 49.5], b: ['Holzbaubetrieb', 10.3, 55.3] },
  { von: 'dk', a: ['Fahrradmanufaktur', 10.4, 55.3], b: ['Hotel am Meer', 12.2, 54.1] },
]

const abstand = (p: Ort, q: Ort) => Math.hypot(p.x - q.x, p.y - q.y)
const naechster = (liste: Ort[], p: Ort) => liste.reduce((m, q) => (abstand(q, p) < abstand(m, p) ? q : m))
const gegenueber = (l: Land): Land => (l === 'dk' ? 'de' : 'dk')

function streue(liste: Ort[], weg: Ort, anzahl: number): Ort[] {
  const aus: Ort[] = []
  for (let v = 0; v < 200 && aus.length < anzahl; v++) {
    const p = liste[Math.floor(Math.random() * liste.length)]
    if ([weg, ...aus].every(q => abstand(p, q) > 0.9)) aus.push(p)
  }
  return aus
}

function beispielRunde(i: number): Runde {
  const { von, a, b } = BEISPIELE[i % BEISPIELE.length]
  const B = naechster(PUNKTE[gegenueber(von)], ort(b[1], b[2]))
  return { a: naechster(PUNKTE[von], ort(a[1], a[2])), b: B, nameA: a[0], nameB: b[0], kandidaten: streue(PUNKTE[gegenueber(von)], B, von === 'dk' ? 11 : 6) }
}

// Zeitpunkte einer Runde in Sekunden
const T = { weg: 0.9, hub: 2.1, geprueft: 3.9, faecher: 4.3, treffer: 6.2, jaB: 6.9, jaA: 7.9, bund: 8.7, funke: 9.6, ende: 13.2 }

const SZENEN = [
  { titel: 'Persönlich geprüft', text: 'Wir lesen jedes Gesuch und jede Antwort.', ab: 0, bis: T.faecher },
  { titel: 'Anonym veröffentlicht', text: 'Auf der anderen Seite sieht man dein Gesuch, nicht deinen Namen.', ab: T.faecher, bis: T.jaB },
  { titel: 'Kontakt bei Ja + Ja', text: 'Erst wenn beide zustimmen, stellen wir euch vor.', ab: T.jaB, bis: T.ende },
]

const klemme = (v: number) => Math.max(0, Math.min(1, v))
const weich = (v: number) => { const k = klemme(v); return k * k * (3 - 2 * k) }
const GOLD = '#F0C877'
const GRUEN = '#3FAE7C'

export default function Kartennetz() {
  const leinwand = useRef<HTMLCanvasElement>(null)
  const pauseRef = useRef(false)
  const weiterRef = useRef<() => void>(() => {})
  const [szene, setSzene] = useState(0)
  const [pause, setPause] = useState(false)

  useEffect(() => {
    const el = leinwand.current
    const c = el?.getContext('2d')
    if (!el || !c) return
    const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const schrift = getComputedStyle(el).fontFamily
    let breite = 0, hoehe = 0, mass = 1
    let zeit = ruhig ? 11.5 : 0, uhr = 0, letzte = 0, bild = 0, sichtbar = false, nr = 0, gezeigt = -1
    let runde = beispielRunde(0)
    const netz: { a: Ort; b: Ort }[] = []
    if (ruhig) { pauseRef.current = true; setPause(true) }

    const messen = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      breite = el.clientWidth; hoehe = el.clientHeight
      el.width = breite * dpr; el.height = hoehe * dpr
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      mass = Math.min(breite / 11.6, hoehe / 13.6)
    }

    // Schräger Blick von Süden nach Norden, mit leichtem Schwenk
    const KIPP = 0.8, FERN = 70
    const bildpunkt = (p: Ort, z = 0) => {
      const w = ruhig ? 0 : Math.sin(uhr * 0.22) * 0.09
      const x = p.x * Math.cos(w) - p.y * Math.sin(w)
      const y = p.x * Math.sin(w) + p.y * Math.cos(w)
      const tiefe = FERN / (FERN + y * Math.cos(KIPP) - z * Math.sin(KIPP))
      return { x: breite / 2 + x * mass * 1.12 * tiefe, y: hoehe * 0.53 - (y * Math.sin(KIPP) + z * Math.cos(KIPP)) * mass * tiefe, t: tiefe }
    }
    type B = ReturnType<typeof bildpunkt>

    const bogen = (a: Ort, b: Ort, za: number, zb: number, hoch: number) => (k: number) =>
      bildpunkt({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }, za + (zb - za) * k + hoch * 4 * k * (1 - k))
    const ziehe = (f: (k: number) => B, von: number, bis: number, farbe: string, dicke: number, deckung: number) => {
      if (bis <= von || deckung <= 0) return
      c.globalAlpha = deckung; c.strokeStyle = farbe; c.lineWidth = dicke; c.lineCap = 'round'
      c.beginPath()
      for (let i = 0; i <= 30; i++) { const p = f(von + ((bis - von) * i) / 30); if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y) }
      c.stroke(); c.globalAlpha = 1
    }
    const schein = (p: { x: number; y: number }, r: number, farbe: string, deckung: number) => {
      if (deckung <= 0) return
      const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r)
      g.addColorStop(0, farbe); g.addColorStop(1, farbe + '00')
      c.globalAlpha = deckung; c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); c.globalAlpha = 1
    }
    const ring = (p: B, r: number, farbe: string, dicke: number, deckung: number, von = 0, bis = Math.PI * 2) => {
      if (deckung <= 0) return
      c.globalAlpha = deckung; c.strokeStyle = farbe; c.lineWidth = dicke
      c.beginPath(); c.ellipse(p.x, p.y, r, r * 0.72, 0, von, bis); c.stroke(); c.globalAlpha = 1
    }
    const komet = (f: (k: number) => B, k: number, farbe: string) => {
      if (k <= 0 || k >= 1) return
      ziehe(f, Math.max(0, k - 0.3), k, farbe, 3, 0.9)
      const p = f(k); schein(p, 16, farbe, 0.8); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(p.x, p.y, 3.2, 0, 7); c.fill()
    }
    /** Schild an einem Ort. Bleibt immer innerhalb der Fläche. */
    const schild = (p: { x: number; y: number }, text: string, unten: boolean, deckung: number, grund = '#FFFFFF', farbe = '#13233F') => {
      if (deckung <= 0) return
      const gr = breite < 480 ? 13 : 14.5
      c.globalAlpha = deckung; c.font = `600 ${gr}px ${schrift}`
      const w = c.measureText(text).width + 22, h = gr + 14
      const x = Math.max(6, Math.min(breite - w - 6, p.x - w / 2)), y = Math.max(6, Math.min(hoehe - h - 6, unten ? p.y + 15 : p.y - 15 - h))
      c.fillStyle = grund; c.beginPath(); c.roundRect(x, y, w, h, h / 2); c.fill()
      c.fillStyle = farbe; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(text, x + 11, y + h / 2 + 0.5); c.globalAlpha = 1
    }

    const male = () => {
      const t = zeit, { a, b, kandidaten } = runde
      const weg = 1 - weich((t - (T.ende - 0.8)) / 0.8)
      c.clearRect(0, 0, breite, hoehe)

      // Länder als Lichtpunkte. Vom Grenzpunkt läuft beim Veröffentlichen eine Welle hinaus.
      const welle = (t - T.faecher) * 5.2
      for (const land of ['dk', 'de'] as const) {
        const hell: [B, number][] = []
        c.fillStyle = land === 'dk' ? '#E58B92' : '#8FB2D9'; c.globalAlpha = 0.62
        c.beginPath()
        for (const q of PUNKTE[land]) {
          const p = bildpunkt(q), r = mass * 0.055 * p.t
          c.moveTo(p.x + r, p.y); c.arc(p.x, p.y, r, 0, 6.3)
          const d = Math.abs(abstand(q, HUB) - welle)
          if (welle > 0 && d < 0.7) hell.push([p, 1 - d / 0.7])
        }
        c.fill()
        c.fillStyle = '#FFE9BC'
        for (const [p, k] of hell) { c.globalAlpha = k * 0.9; c.beginPath(); c.arc(p.x, p.y, mass * 0.08 * p.t, 0, 7); c.fill() }
        c.globalAlpha = 1
      }

      const H = bildpunkt(HUB, HUB_HOEHE), HB = bildpunkt(HUB)
      const A = bildpunkt(a), BP = bildpunkt(b)
      const radius = mass * 0.62

      // Frühere Verbindungen bleiben stehen: das Netz wächst
      netz.forEach((v, i) => {
        const f = bogen(v.a, v.b, 0, 0, abstand(v.a, v.b) * 0.3)
        ziehe(f, 0, 1, GOLD, 1.3, 0.34)
        const k = (uhr * 0.16 + i * 0.37) % 1, p = f(k); schein(p, 7, GOLD, 0.75)
        for (const o of [v.a, v.b]) schein(bildpunkt(o), 8, GOLD, 0.7)
      })

      // Easy B2B schwebt über der Grenze
      const strahl = c.createLinearGradient(0, H.y, 0, HB.y)
      strahl.addColorStop(0, GOLD + '66'); strahl.addColorStop(1, GOLD + '00')
      c.fillStyle = strahl; c.beginPath(); c.moveTo(H.x - radius, H.y); c.lineTo(H.x + radius, H.y); c.lineTo(HB.x, HB.y + 4); c.fill()
      schein(H, radius * 2.1, GOLD, 0.34)
      ring(H, radius, GOLD, 2.4, 1)
      const pruef = weich((t - T.hub) / 0.3) * (1 - weich((t - T.geprueft) / 0.3))
      if (pruef > 0) {
        for (let i = 0; i < 3; i++) ring(H, radius * (1.25 + i * 0.22), '#FFFFFF', 2, pruef * (0.9 - i * 0.25), uhr * (3 - i) + i * 2, uhr * (3 - i) + i * 2 + 1.9)
        const y = H.y + Math.sin((t - T.hub) * 5) * radius * 0.6
        c.globalAlpha = pruef; c.strokeStyle = '#FFFFFF'; c.lineWidth = 2; c.beginPath(); c.moveTo(H.x - radius * 0.75, y); c.lineTo(H.x + radius * 0.75, y); c.stroke(); c.globalAlpha = 1
      }

      // 1 · Das Gesuch entsteht und geht zur Prüfung
      const da = weich(t / 0.5) * weg
      schein(A, 24, GOLD, da * 0.9)
      for (let i = 0; i < 2; i++) { const k = (t * 0.7 + i * 0.5) % 1; ring(A, 6 + k * 26, GOLD, 1.8, da * (1 - k)) }
      const hin = bogen(a, HUB, 0, HUB_HOEHE, 1)
      ziehe(hin, 0, weich((t - T.weg) / (T.hub - T.weg)), GOLD, 1.6, 0.5 * weg)
      komet(hin, weich((t - T.weg) / (T.hub - T.weg)), GOLD)

      // 2 · Anonym auf die andere Seite
      const raus = weich((t - T.faecher) / 1.3)
      const verblasst = 1 - weich((t - T.treffer) / 0.6)
      kandidaten.forEach(k => {
        const f = bogen(HUB, k, HUB_HOEHE, 0, 0.7)
        ziehe(f, 0, raus, '#FFFFFF', 1.2, 0.4 * verblasst); if (t < T.treffer) komet(f, raus, '#FFFFFF')
        schein(bildpunkt(k), 12, '#FFFFFF', raus >= 1 ? 0.8 * verblasst : 0)
      })
      const zuB = bogen(HUB, b, HUB_HOEHE, 0, 0.9)
      ziehe(zuB, 0, raus, '#FFFFFF', 1.4, 0.55 * weg)
      const treffer = weich((t - T.treffer) / 0.5) * weg
      schein(BP, 26, GOLD, Math.max(treffer, raus >= 1 ? 0.5 * weg : 0))
      for (let i = 0; i < 2; i++) { const k = (t * 0.7 + i * 0.5) % 1; ring(BP, 6 + k * 26, GOLD, 1.8, treffer * (1 - k)) }

      // 3 · Ja + Ja: Von beiden Seiten läuft Licht zusammen und trifft sich bei Easy B2B
      const bund = weich((t - T.bund) / (T.funke - T.bund))
      if (bund > 0) {
        for (const o of [a, b]) {
          const f = bogen(o, HUB, 0, HUB_HOEHE, 1)
          ziehe(f, 0, bund, GOLD, 9, 0.22 * weg); ziehe(f, 0, bund, GOLD, 3.2, weg); komet(f, bund, '#FFFFFF')
        }
      }
      const f = (t - T.funke) / 1.2
      if (f > 0 && f < 1) {
        schein(H, mass * (0.8 + f * 2.6), '#FFF3D6', 1 - f)
        for (let i = 0; i < 18; i++) {
          const w = (i / 18) * Math.PI * 2, r1 = mass * (0.5 + f * (1.5 + (i % 3) * 0.4)), r0 = r1 - mass * 0.35 * (1 - f)
          c.globalAlpha = 1 - f; c.strokeStyle = GOLD; c.lineWidth = 2.4; c.beginPath()
          c.moveTo(H.x + Math.cos(w) * r0, H.y + Math.sin(w) * r0 * 0.8); c.lineTo(H.x + Math.cos(w) * r1, H.y + Math.sin(w) * r1 * 0.8); c.stroke()
        }
        c.globalAlpha = 1
      }

      // Ländernamen im freien Raum neben den Umrissen
      c.font = `600 ${breite < 480 ? 12 : 13.5}px ${schrift}`; c.textBaseline = 'middle'; c.textAlign = 'left'
      for (const [name, o, farbe] of [['Dänemark', ort(11.2, 57.15), '#F0A9AE'], ['Deutschland', ort(13.1, 49.75), '#A9C6E6']] as const) {
        const p = bildpunkt(o); c.fillStyle = farbe; c.fillText(name, Math.min(p.x, breite - c.measureText(name).width - 8), p.y)
      }

      // Schilder
      const unten = A.y > BP.y
      const geheim = t >= T.faecher && t < T.funke
      const jaA = t >= T.jaA && t < T.funke, jaB = t >= T.jaB && t < T.funke
      schild(A, jaA ? '✓ Ja' : geheim ? 'anonym' : runde.nameA, unten, da, jaA ? GRUEN : geheim ? '#3A4A66' : '#FFFFFF', jaA || geheim ? '#FFFFFF' : '#13233F')
      schild(BP, jaB ? '✓ Ja' : t >= T.funke ? runde.nameB : 'Das passt', !unten, treffer, jaB ? GRUEN : t >= T.funke ? '#FFFFFF' : GOLD, jaB ? '#FFFFFF' : '#13233F')
      const gut = t >= T.geprueft && t < T.treffer, fertig = t >= T.funke
      const seite = { x: H.x, y: H.y - radius * 0.72 + 6 }
      schild(seite, pruef > 0.5 ? 'Wir prüfen' : gut ? '✓ Geprüft' : fertig ? 'Verbunden' : 'Easy B2B', false, 1, gut ? GRUEN : GOLD, gut ? '#FFFFFF' : '#13233F')
    }

    const starte = (neu: Runde) => { runde = neu; zeit = 0 }
    const fertigeRunde = () => { netz.push({ a: runde.a, b: runde.b }); if (netz.length > 6) netz.shift() }
    const takt = (jetzt: number) => {
      const dt = Math.min(0.05, (jetzt - letzte) / 1000); letzte = jetzt
      zeit += dt; uhr += dt
      if (zeit >= T.ende) { fertigeRunde(); starte(beispielRunde(++nr)) }
      zeige(); male()
      bild = requestAnimationFrame(takt)
    }
    const zeige = () => {
      const i = SZENEN.findIndex(x => zeit >= x.ab && zeit < x.bis)
      if (i !== gezeigt) { gezeigt = i; setSzene(i) }
    }
    const lauf = () => {
      cancelAnimationFrame(bild)
      if (sichtbar && !pauseRef.current) { letzte = performance.now(); bild = requestAnimationFrame(takt) } else male()
    }
    weiterRef.current = lauf

    const tippen = (e: MouseEvent) => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
      let best: { o: Ort; land: Land; d: number } | null = null
      for (const land of ['dk', 'de'] as const) for (const o of PUNKTE[land]) {
        const p = bildpunkt(o), d = Math.hypot(p.x - x, p.y - y)
        if (!best || d < best.d) best = { o, land, d }
      }
      if (!best || best.d > 40) return
      const ziel = PUNKTE[gegenueber(best.land)], b = streue(ziel, best.o, 1)[0]
      if (zeit > T.funke) fertigeRunde()
      starte({ a: best.o, b, nameA: 'Dein Gesuch', nameB: 'Dein Gegenüber', kandidaten: streue(ziel, b, best.land === 'dk' ? 11 : 6) })
      pauseRef.current = false; setPause(false); lauf()
    }

    messen(); zeige(); male()
    const ro = new ResizeObserver(() => { messen(); male() }); ro.observe(el)
    const io = new IntersectionObserver(e => { sichtbar = e[e.length - 1].isIntersecting; lauf() }, { threshold: 0.2 }); io.observe(el)
    el.addEventListener('click', tippen)
    return () => { cancelAnimationFrame(bild); ro.disconnect(); io.disconnect(); el.removeEventListener('click', tippen) }
  }, [])

  const umschalten = () => { pauseRef.current = !pause; setPause(!pause); weiterRef.current() }

  return (
    <div className={s.feld}>
      <ol className={s.texte}>
        {SZENEN.map((x, i) => (
          <li key={x.titel} className={i === szene ? s.aktiv : undefined}>
            <span className={s.nr} aria-hidden="true">{i + 1}</span>
            <div><strong>{x.titel}</strong><p>{x.text}</p></div>
          </li>
        ))}
      </ol>
      <div className={s.karte}>
        <canvas
          ref={leinwand} role="img"
          aria-label="Animierte Karte von Dänemark und Deutschland: Ein Gesuch geht zu Easy B2B an die Grenze, wird geprüft und erscheint anonym im anderen Land. Jemand sagt Ja, die suchende Seite sagt Ja, und beide werden verbunden."
        />
      </div>
      <p className={s.hinweis}>Tipp auf deinen Ort und starte ein Gesuch.</p>
      <button type="button" className={s.pause} onClick={umschalten} aria-label={pause ? 'Animation abspielen' : 'Animation anhalten'}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
          {pause ? <path d="M2.5 1l8 5-8 5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
        </svg>
      </button>
    </div>
  )
}
