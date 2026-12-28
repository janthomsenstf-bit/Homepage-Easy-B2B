import Link from 'next/link'
import Rechtliches from '@/components/rechtliches/Rechtliches'

export const metadata = {
  title: 'Impressum – Easy B2B',
}

export default function Impressum() {
  return (
    <Rechtliches titel="Impressum" stand="28.12.2026" entwurf={false}>
      <h2>Angaben gemäß § 5 DDG</h2>
      <address>
        Jan Thomsen
        <br />
        Easy B2B (Einzelunternehmen)
        <br />
        Hauptstraße 24a
        <br />
        24986 Mittelangeln
        <br />
        Deutschland
      </address>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href="mailto:kontakt@easy-b2b.de">kontakt@easy-b2b.de</a>
        <br />
        Kontaktformular: <Link href="/kontakt">easy-b2b.de/kontakt</Link>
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
