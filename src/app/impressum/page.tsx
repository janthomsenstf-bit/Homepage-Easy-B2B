import Rechtliches, { Pruefen } from '@/components/rechtliches/Rechtliches'

export const metadata = {
  title: 'Impressum – Easy B2B',
  robots: { index: false }, // Entwurf: erst nach Freigabe indexieren lassen
}

export default function Impressum() {
  return (
    <Rechtliches titel="Impressum" stand="Entwurf vom 28.12.2026">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        <Pruefen>Seit Mai 2024 gilt das Digitale-Dienste-Gesetz (DDG). Der Text von 2020 nannte noch § 5 TMG.</Pruefen>
      </p>
      <address>
        Jan Thomsen
        <br />
        Easy B2B
        <br />
        Dorfstraße 15
        <br />
        24975 Maasbüll
        <br />
        Deutschland
      </address>
      <p>
        <Pruefen>
          Ist die Anschrift noch aktuell? Unter welchem Namen und in welcher Rechtsform tritt Easy B2B auf, zum Beispiel als
          Einzelunternehmen von Jan Thomsen?
        </Pruefen>
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: +49 (0) 4608 89299-51
        <br />
        E-Mail: jan@easy-b2b.net
      </p>
      <p>
        <Pruefen>
          Telefonnummer und E-Mail stammen von 2020. Die neue Seite nennt an anderer Stelle anfragen@easyb2b.de. Welche
          Domain und Adresse gelten künftig?
        </Pruefen>
      </p>

      <h2>Umsatzsteuer</h2>
      <p>
        <Pruefen>
          Falls vorhanden, gehört hier die Umsatzsteuer-Identifikationsnummer nach § 27a UStG hin. Die Steuernummer aus dem
          Text von 2020 habe ich bewusst weggelassen, weil sie im Impressum nicht vorgeschrieben ist.
        </Pruefen>
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>Jan Thomsen, Anschrift wie oben.</p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Easy B2B richtet sich an Unternehmen. Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor
        einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </Rechtliches>
  )
}
