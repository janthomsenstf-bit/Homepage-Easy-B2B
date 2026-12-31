import Link from 'next/link'
import Rechtliches, { Pruefen } from '@/components/rechtliches/Rechtliches'

export const metadata = {
  title: 'Datenschutz – Easy B2B',
  robots: { index: false }, // Entwurf: erst nach Freigabe indexieren lassen
}

export default function Datenschutz() {
  return (
    <Rechtliches titel="Datenschutz" stand="Entwurf vom 31.12.2026">
      <p>
        <Pruefen>
          Der Text von 2020 stammt aus einer Vorlage für eine Kanzlei-Webseite (er nennt etwa „Kanzleiwebseite“ und § 83
          StBerG) und beschreibt nur Logfiles, Kontaktformular und Cookies. Die neue Plattform verarbeitet deutlich mehr:
          Konten, Gesuche, Interessensbekundungen und E-Mails. Ich habe den Aufbau übernommen und an die heutige Plattform
          angepasst. Bitte vor der Veröffentlichung fachlich prüfen lassen, zum Beispiel mit einem Datenschutz-Generator
          oder einer Beratung.
        </Pruefen>
      </p>

      <h2>1. Wer ist verantwortlich?</h2>
      <address>
        Jan Thomsen · Easy B2B
        <br />
        Hauptstraße 24a · 24986 Mittelangeln · Deutschland
        <br />
        E-Mail: kontakt@easy-b2b.de
      </address>

      <h2>2. Aufruf der Webseite</h2>
      <p>
        Wenn du die Webseite aufrufst, überträgt dein Browser automatisch Daten an den Server: IP-Adresse, Datum und Uhrzeit,
        aufgerufene Seite, die Seite, von der du kommst, sowie Browser und Betriebssystem. Diese Daten werden kurzzeitig in
        Protokolldateien gespeichert, um die Seite auszuliefern und ihre Sicherheit und Stabilität zu gewährleisten.
        Rechtsgrundlage ist unser berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Wir nutzen diese Daten nicht, um
        dich als Person zu erkennen.
      </p>
      <p>
        <Pruefen>
          Hosting: Laut Projektunterlagen läuft die Seite bei Vercel. Anbieter, Serverstandort, Speicherdauer der Logfiles
          und den Vertrag zur Auftragsverarbeitung ergänzen. Bei einem Anbieter mit Sitz in den USA auch die Grundlage der
          Übermittlung nennen (etwa EU-US Data Privacy Framework).
        </Pruefen>
      </p>

      <h2>3. Kontaktformular und E-Mail</h2>
      <p>
        Wenn du uns über das Kontaktformular oder per E-Mail schreibst, verarbeiten wir deine Angaben, um deine Anfrage zu
        beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um eine Zusammenarbeit geht, sonst unser
        berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Wir löschen die Daten, wenn die Anfrage erledigt ist und
        keine Aufbewahrungspflicht besteht.
      </p>
      <p>
        <Pruefen>
          Das Kontaktformular verschickt die Nachricht derzeit über den Dienst Formspree (USA). Entweder Formspree hier mit
          Übermittlungsgrundlage nennen oder das Formular auf die eigene Plattform umstellen.
        </Pruefen>
      </p>

      <h2>4. Konto, Gesuche und Interessensbekundungen</h2>
      <p>
        Für ein Konto speichern wir Firmenname, Ansprechperson, E-Mail-Adresse, optional Telefonnummer und dein Passwort in
        verschlüsselter Form (als Hash). Für ein Gesuch kommen deine Angaben zum Vorhaben hinzu, für eine
        Interessensbekundung deine Angaben zu deinem Unternehmen und warum du passt.
      </p>
      <ul>
        <li>
          Gesuche erscheinen öffentlich ohne Firmennamen, Personennamen und Kontaktdaten. Produktbilder und Details sind
          möglich, deshalb lässt sich eine Wiedererkennung nicht ganz ausschließen.
        </li>
        <li>
          Wir lesen jedes Gesuch und jede Interessensbekundung persönlich und prüfen dafür Stammdaten, E-Mail und Telefon.
        </li>
        <li>
          Kontaktdaten geben wir erst weiter, wenn beide Seiten zugestimmt haben, und nur im geschützten Bereich der
          Beteiligten.
        </li>
        <li>
          Als Netzwerkmitglied speichern wir zusätzlich Länder, Region, Branchen, gewünschte Partnerschaften, Sprachen und
          deine Beschreibung. Damit gleichen wir neue Gesuche nach festen Regeln ab. Ob wir dich zu einem Gesuch
          anschreiben, entscheidet ein Mensch. Grundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Du kannst sie
          jederzeit widerrufen, indem du die Mitgliedschaft in deinem Bereich beendest oder uns schreibst.
        </li>
      </ul>
      <p>
        Rechtsgrundlage ist die Nutzung der Plattform nach Art. 6 Abs. 1 lit. b DSGVO, für die Weitergabe deiner
        Kontaktdaten deine Zustimmung nach Art. 6 Abs. 1 lit. a DSGVO.
      </p>
      <p>
        <Pruefen>
          Speicherdauer festlegen: Wann werden Konten, abgelaufene Gesuche und abgelehnte Interessensbekundungen gelöscht?
          Außerdem den Anbieter der Datenbank und seinen Serverstandort ergänzen.
        </Pruefen>
      </p>

      <h2>5. KI-Hilfe beim Ausfüllen</h2>
      <p>
        Beim Ausfüllen deines Gesuchs kannst du dir von einer Künstlichen Intelligenz helfen lassen. Das ist freiwillig. Es
        werden nur dann Daten übermittelt, wenn du selbst auf einen KI-Knopf klickst. Ohne KI-Hilfe kannst du dein Gesuch
        genauso einreichen.
      </p>
      <ul>
        <li>
          Übermittelt werden die gewählte Kategorie, die Richtung (Deutschland oder Dänemark) und deine bisherigen Antworten
          zur Zusammenarbeit, damit die KI den Zusammenhang versteht.
        </li>
        <li>
          Die Felder mit Firmenname, Ansprechperson, E-Mail-Adresse und Telefonnummer übermitteln wir nicht. Bitte schreib
          solche Angaben deshalb auch nicht in deine Antworten.
        </li>
        <li>
          Empfänger ist unser Dienstleister Anthropic mit Sitz in den USA. Anthropic löscht Eingaben und Ergebnisse nach
          eigenen Angaben in der Regel innerhalb von 30 Tagen. Länger werden sie zum Beispiel aufbewahrt, wenn ein Verstoß
          gegen die Nutzungsregeln vermutet wird oder ein Gesetz es verlangt.
        </li>
        <li>
          Die KI macht nur Vorschläge. Ob du einen Vorschlag übernimmst, entscheidest du. Über die Veröffentlichung deines
          Gesuchs entscheidet ein Mensch. Wir speichern außerdem, wie oft du die KI-Hilfe für ein Gesuch genutzt hast.
        </li>
      </ul>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, weil wir die Hilfe auf deinen Wunsch bereitstellen.
      </p>
      <p>
        <Pruefen>
          Rechtsgrundlage und Vertragspartner bei Anthropic bestätigen. Der Vertrag zur Auftragsverarbeitung mit
          Standardvertragsklauseln ist laut Anthropic Teil der Geschäftsbedingungen für Unternehmen. Bitte prüfen, ob er für
          das eigene Konto gilt, und die Übermittlungsgrundlage hier nennen.
        </Pruefen>
      </p>

      <h2>6. E-Mails der Plattform</h2>
      <p>
        Bestätigungen, Passwort-Links und Benachrichtigungen verschicken wir über den Dienst Resend. Dabei werden deine
        E-Mail-Adresse und der Inhalt der Nachricht an Resend übermittelt. Wir protokollieren, an wen welche Art von E-Mail
        ging und ob der Versand geklappt hat.
      </p>
      <p>
        <Pruefen>
          Resend hat seinen Sitz in den USA. Vertrag zur Auftragsverarbeitung und Übermittlungsgrundlage prüfen und hier
          nennen.
        </Pruefen>
      </p>

      <h2>7. Cookies</h2>
      <p>
        Wir setzen nur ein Cookie, das technisch nötig ist: Es hält dich nach dem Anmelden bis zu 30 Tage angemeldet. Ohne
        Anmeldung setzen wir keine Cookies. Es gibt keine Analyse- oder Werbe-Cookies. Rechtsgrundlage ist § 25 Abs. 2 TDDDG
        und Art. 6 Abs. 1 lit. b DSGVO.
      </p>

      <h2>8. Schriftarten</h2>
      <p>
        Die Schriften dieser Seite liegen auf unserem eigenen Server. Beim Aufruf werden keine Daten an Google oder andere
        Schriftanbieter übertragen.
      </p>

      <h2>9. Weitergabe an Dritte</h2>
      <p>
        Wir geben personenbezogene Daten nur weiter, wenn du eingewilligt hast, wenn es für die Vermittlung oder eine von
        dir gestartete Funktion wie die KI-Hilfe nötig ist, wenn
        eine gesetzliche Pflicht besteht oder wenn es zur Durchsetzung von Rechtsansprüchen erforderlich ist. Wir verkaufen
        keine Daten und haben keine Sponsoren.
      </p>

      <h2>10. Deine Rechte</h2>
      <p>Du hast jederzeit das Recht auf</p>
      <ul>
        <li>Auskunft über die Daten, die wir über dich speichern (Art. 15 DSGVO),</li>
        <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO),</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
        <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO),</li>
        <li>Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO).</li>
      </ul>
      <p>
        Eine formlose Nachricht an die oben genannte Adresse genügt. Du kannst dich außerdem bei einer
        Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Unabhängigen Landeszentrum für Datenschutz
        Schleswig-Holstein.
      </p>

      <h2>11. Stand</h2>
      <p>
        Diese Datenschutzerklärung hat den Stand Dezember 2026. Wenn sich die Plattform ändert, passen wir sie an. Fragen?{' '}
        <Link href="/kontakt">Schreib uns</Link>.
      </p>
    </Rechtliches>
  )
}
