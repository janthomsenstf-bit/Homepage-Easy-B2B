import type { Metadata } from "next";
import Zugang from "./Zugang";
import s from "./bald.module.css";

export const metadata: Metadata = {
  title: "Easy B2B · Bald geht es los",
  robots: { index: false, follow: false },
};

export default function Bald() {
  return (
    <main className={s.seite}>
      <div className={s.karte}>
        <div className={s.logo}>
          Easy <span>B2B</span>
        </div>
        <p className={s.eyebrow}>Seite in Bearbeitung</p>
        <h1 className={s.titel}>
          Hier entsteht gerade etwas. <em>Bald ist es so weit.</em>
        </h1>
        <p className={s.text}>
          Wir legen letzte Hand an. In Kürze ist die Seite für alle offen. Du hast schon ein Passwort? Dann geht es hier
          direkt weiter.
        </p>
        <Zugang />
      </div>
      <footer className={s.fuss}>
        <a href="/impressum">Impressum</a>
        <a href="/datenschutz">Datenschutz</a>
      </footer>
    </main>
  );
}
