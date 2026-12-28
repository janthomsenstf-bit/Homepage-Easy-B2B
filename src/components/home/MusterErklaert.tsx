import { RichtungFlaggen } from '@/components/ui/Flagge'
import { MUSTERANZEIGE, REIFE_STUFEN } from '@/lib/content'
import { MUSTER_ERKLAERUNGEN } from '@/lib/ideen'
import styles from './Bereiche.module.css'

function Punkt({ nr }: { nr: number }) {
  return (
    <span className={styles.punkt} aria-label={`Erklärung ${nr}`}>
      {nr}
    </span>
  )
}

/** Startseite, Bereich 3: Musteranzeige mit nummerierten Erklärungen daneben. */
export default function MusterErklaert() {
  const reifeIndex = REIFE_STUFEN.indexOf(MUSTERANZEIGE.reife)
  const [wen, mit, wer] = MUSTERANZEIGE.abschnitte

  return (
    <div className={styles.muster}>
      <article className={styles.anzeige} aria-label="Musteranzeige, erfunden">
        <div className={styles.anzeigeChips}>
          <span className={styles.chipFiktiv}>Musteranzeige · erfunden</span>
          <span className={styles.chip}>
            <RichtungFlaggen richtung="DK → DE" /> DK → DE
          </span>
          <span className={styles.chip}>
            Anonym <Punkt nr={8} />
          </span>
        </div>

        <h3 className={styles.anzeigeTitel}>
          {MUSTERANZEIGE.titel} <Punkt nr={1} />
        </h3>

        <dl className={styles.eckdaten}>
          {MUSTERANZEIGE.eckdaten.map((e, i) => (
            <div key={e.label}>
              <dt>{e.label}</dt>
              <dd>
                {e.wert} {i === MUSTERANZEIGE.eckdaten.length - 1 ? <Punkt nr={2} /> : null}
              </dd>
            </div>
          ))}
        </dl>

        <div className={styles.abschnitte}>
          <div>
            <strong>{wen.titel} <Punkt nr={3} /></strong>
            <p>{wen.text}</p>
          </div>
          <div>
            <strong>{mit.titel} <Punkt nr={4} /></strong>
            <p>{mit.text}</p>
          </div>
          <div>
            <strong>{wer.titel} <Punkt nr={5} /></strong>
            <p>{wer.text}</p>
          </div>
        </div>

        <div className={styles.anzeigeFuss}>
          <div>
            <span className={styles.monoLabel}>Selbsteinschätzung <Punkt nr={6} /></span>
            <ol className={styles.barometer} aria-label={`Selbsteinschätzung: ${MUSTERANZEIGE.reife}`}>
              {REIFE_STUFEN.map((s, i) => (
                <li key={s} className={i <= reifeIndex ? styles.barAn : ''} title={s} />
              ))}
            </ol>
            <strong>{MUSTERANZEIGE.reife}</strong>
            <p>„{MUSTERANZEIGE.reifeBegruendung}“</p>
          </div>
          <div className={styles.geprueft}>
            <strong>✓ Von Easy B2B geprüft <Punkt nr={7} /></strong>
            <p>{MUSTERANZEIGE.pruefung}</p>
          </div>
        </div>
      </article>

      <ol className={styles.erklaerungen}>
        {MUSTER_ERKLAERUNGEN.map(e => (
          <li key={e.nr}>
            <span className={styles.punkt} aria-hidden="true">{e.nr}</span>
            <div>
              <strong>{e.titel}</strong>
              <p>{e.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
