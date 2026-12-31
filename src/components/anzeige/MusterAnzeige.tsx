import { Flagge } from '@/components/ui/Flagge'
import DeutschlandKarte from './DeutschlandKarte'
import { MUSTER as m } from '@/lib/musteranzeige'
import s from './MusterAnzeige.module.css'

function Haken() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={s.haken} aria-hidden="true">
      <path d="M5 12.5l4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Pfeil() {
  return (
    <svg width="22" height="14" viewBox="0 0 24 14" fill="none" className={s.pfeil} aria-hidden="true">
      <path d="M2 7h18m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Die vollständig ausgefüllte Musteranzeige: dunkler Kopf, Text links, Fakten rechts. */
export default function MusterAnzeige() {
  return (
    <article className={s.karte} aria-label="Musteranzeige, erfunden">
      <header className={s.kopf}>
        <div className={s.kopfZeile}>
          <span className={s.beispiel}>Beispiel · erfunden</span>
          <span className={s.chip}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" />
              <path d="M8 11V8a4 4 0 018 0v3" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            Anonym
          </span>
        </div>
        <h1>{m.titel}</h1>
        <p className={s.richtung}>
          <Flagge land="dk" hoehe={15} /><Pfeil /><Flagge land="de" hoehe={15} /> {m.richtungLang}
        </p>
        <div className={s.chips}>
          {m.chips.map(c => <span key={c} className={s.chip}>{c}</span>)}
          <span className={s.chipGold}>aktiv bis {m.aktivBis}</span>
        </div>
      </header>

      <div className={s.inhalt}>
        <div className={s.haupt}>
          <section>
            <h2>Wer wir sind</h2>
            {m.werWirSind.map(t => <p key={t}>{t}</p>)}
          </section>

          <section>
            <h2>Wen wir suchen</h2>
            <p>{m.wenIntro}</p>
            <ul className={s.punkte}>{m.wen.map(t => <li key={t}>{t}</li>)}</ul>
            <p className={s.zwischen}>{m.mussIntro}</p>
            <ul className={s.liste}>{m.muss.map(t => <li key={t}><Haken />{t}</li>)}</ul>
          </section>

          <section>
            <h2>Was wir gemeinsam erreichen wollen</h2>
            <p>{m.ziel}</p>
          </section>

          <section>
            <h2>Wer was übernimmt</h2>
            <div className={s.zwei}>
              <div><h3>Du</h3><ul className={s.liste}>{m.du.map(t => <li key={t}>{t}</li>)}</ul></div>
              <div><h3>Wir</h3><ul className={s.liste}>{m.wir.map(t => <li key={t}>{t}</li>)}</ul></div>
            </div>
          </section>

          <section>
            <h2>Eine Zusammenarbeit mit uns bedeutet</h2>
            <ul className={`${s.liste} ${s.listeZwei}`}>{m.bedeutet.map(t => <li key={t}><Haken />{t}</li>)}</ul>
          </section>

          <section>
            <h2>So lernen wir uns kennen</h2>
            <ol className={s.schritte}>
              {m.schritte.map(x => <li key={x.wann}><span>{x.wann}</span><h3>{x.titel}</h3><p>{x.text}</p></li>)}
            </ol>
          </section>

          <section className={s.anmerkung}>
            <h2>Persönliche Anmerkung</h2>
            <p>{m.anmerkung}</p>
          </section>
        </div>

        <aside className={s.seite}>
          <div className={s.fakt}>
            <h2>Selbsteinschätzung</h2>
            <p className={s.klein}>Eigene Angabe des Unternehmens, keine Bewertung durch Easy B2B.</p>
            <p className={s.wert}><span>{m.reifeLabel}</span><strong>{m.reife}/10</strong></p>
            <div className={s.balken} aria-hidden="true"><div style={{ width: `${m.reife * 10}%` }} /></div>
            <ul className={s.status}>
              {m.fertig.map(t => <li key={t}><Haken />{t}</li>)}
              {m.offen.map(t => <li key={t} className={s.offen}><span aria-hidden="true" />{t} (in Arbeit)</li>)}
            </ul>
            <dl className={s.skala}>
              {m.skala.map(x => <div key={x.n}><dt>{x.n}</dt><dd>{x.t}</dd></div>)}
            </dl>
          </div>

          <div className={s.fakt}>
            <h2>Wo gesucht wird</h2>
            <p className={s.stark}>{m.region}</p>
            <div className={s.karteRahmen}>
              <DeutschlandKarte
                start={m.karte.start} spaeter={m.karte.spaeter} nadeln={m.karte.nadeln}
                beschreibung={`Deutschlandkarte. Zum Start: ${m.karte.startText}. Danach: ${m.karte.spaeterText}.`}
              />
            </div>
            <dl className={s.legende}>
              <div><dt><i className={s.farbeStart} />Zum Start</dt><dd>{m.karte.startText}</dd></div>
              <div><dt><i className={s.farbeSpaeter} />Danach</dt><dd>{m.karte.spaeterText}</dd></div>
            </dl>
          </div>

          <div className={s.fakt}>
            <h2>Laufzeit der Anzeige</h2>
            <div className={s.laufzeit}>
              <div><span>Start</span><strong>{m.aktivAb}</strong></div>
              <Pfeil />
              <div><span>Ende</span><strong>{m.aktivBis}</strong></div>
            </div>
          </div>
        </aside>
      </div>

      <footer className={s.fuss}>
        <p><strong>Bist du genau die Person, die hier gesucht wird?</strong> Dann schreib uns kurz, warum du gut passt und was du beitragen kannst. Wir bringen euch zusammen, sobald beide Ja sagen.</p>
        {/* Im Muster ohne Funktion: Auf eine erfundene Anzeige kann sich niemand melden. */}
        <span className={s.knopf}>Ich interessiere mich</span>
      </footer>
    </article>
  )
}
