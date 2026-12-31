import Link from 'next/link'
import { RichtungFlaggen } from '@/components/ui/Flagge'
import { MUSTER as m } from '@/lib/musteranzeige'
import s from './MusterAnzeige.module.css'

/** Die vollständig ausgefüllte Musteranzeige, so wie ein Interessent sie lesen würde. */
export default function MusterAnzeige() {
  return (
    <main>
      <section className={s.kopf}>
        <div className={`${s.inner} ${s.kopfRaster}`}>
          <div>
            <div className={s.chips}>
              <span className={s.fiktiv}>Musteranzeige · erfunden</span>
              <span className={s.chip}><RichtungFlaggen richtung={m.richtung} /> {m.richtung}</span>
              {m.chips.map(c => <span key={c} className={s.chip}>{c}</span>)}
            </div>
            <h1>{m.titel}</h1>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/szenen/lebensmittel-0.svg" alt="Zeichnung: links die Brennerei, rechts eine Bar" className={s.bild} />
        </div>
        <dl className={`${s.inner} ${s.eckdaten}`}>
          {m.eckdaten.map(e => <div key={e.label}><dt>{e.label}</dt><dd>{e.wert}</dd></div>)}
        </dl>
      </section>

      <section className={s.koerper}>
        <div className={`${s.inner} ${s.layout}`}>
          <article className={s.artikel}>
            <div>
              <h2>Wer wir sind und wen wir suchen</h2>
              {m.wer.map(t => <p key={t} className={s.lead}>{t}</p>)}
            </div>

            <div>
              <h2>Was du mitbringen solltest</h2>
              <ul className={s.haken}>{m.bedingungen.map(t => <li key={t}>{t}</li>)}</ul>
            </div>

            <div>
              <h2>Was wir gemeinsam erreichen wollen</h2>
              <div className={s.ziel}><strong>{m.ziel.zahl}</strong><p>{m.ziel.text}</p></div>
              <h3>Wo wir anfangen</h3>
              <p>{m.region}</p>
            </div>

            <div>
              <h2>Wer was übernimmt</h2>
              <div className={s.zwei}>
                <div className={s.kasten}><h3>Du</h3><ul className={s.liste}>{m.aufgabenDu.map(t => <li key={t}>{t}</li>)}</ul></div>
                <div className={s.kasten}><h3>Wir</h3><ul className={s.liste}>{m.aufgabenWir.map(t => <li key={t}>{t}</li>)}</ul></div>
              </div>
            </div>

            <div>
              <h2>Worauf du dich verlassen kannst</h2>
              <div className={s.zusagen}>
                <div><h3>Dein Anteil am Erfolg</h3><p>{m.erfolg}</p></div>
                <div><h3>Menge und Lieferung</h3><p>{m.planen}</p></div>
                <div><h3>Wer für dich da ist</h3><p>{m.einsatz}</p></div>
              </div>
            </div>

            <div>
              <h2>Wie weit wir sind</h2>
              <ol className={s.stufen} aria-label={`Selbsteinschätzung: ${m.stufen[m.stufe]}`}>
                {m.stufen.map((t, i) => <li key={t} className={i <= m.stufe ? s.an : ''} aria-current={i === m.stufe ? 'step' : undefined}>{t}</li>)}
              </ol>
              <p>{m.einschaetzung}</p>
              <ul className={s.stand}>
                {m.vorbereitung.map(v => (
                  <li key={v.text}><span>{v.text}</span><em className={v.stand === 'fertig' ? s.fertig : s.arbeit}>{v.stand}</em></li>
                ))}
              </ul>
            </div>

            <div>
              <h2>So lernen wir uns kennen</h2>
              <ol className={s.schritte}>
                {m.schritte.map(x => <li key={x.wann}><span>{x.wann}</span><h3>{x.titel}</h3><p>{x.text}</p></li>)}
              </ol>
            </div>
          </article>

          <aside className={s.seite}>
            <div className={s.cta}>
              <h2>So könnte dein Gesuch aussehen</h2>
              <p>Du beantwortest ein paar Fragen. Wir lesen alles persönlich und helfen dir beim Formulieren.</p>
              <Link href="/anfrage-einreichen">Eigenes Gesuch aufgeben →</Link>
            </div>
            <div className={s.box}>
              <h3>Von Easy B2B geprüft</h3>
              <p>Ein echtes Gesuch liest ein Mensch, bevor es erscheint. Ist etwas unklar, fragen wir nach.</p>
            </div>
            <div className={s.box}>
              <h3>Anonym veröffentlicht</h3>
              <p>Firmenname und Kontaktdaten gibt es erst, wenn beide Seiten Ja sagen.</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
