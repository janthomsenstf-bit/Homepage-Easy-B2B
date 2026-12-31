"use client";
import { useState } from "react";
import s from "./bald.module.css";

export default function Zugang() {
  const [passwort, setPasswort] = useState("");
  const [fehler, setFehler] = useState("");
  const [laeuft, setLaeuft] = useState(false);

  async function absenden(e: React.FormEvent) {
    e.preventDefault();
    setFehler("");
    setLaeuft(true);
    const res = await fetch("/api/zugang", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passwort }),
    }).catch(() => null);
    if (res && res.ok) {
      window.location.reload();
      return;
    }
    const daten = res ? await res.json().catch(() => ({})) : {};
    setFehler(daten.error || "Das hat nicht geklappt. Bitte versuch es noch einmal.");
    setLaeuft(false);
  }

  return (
    <form className={s.form} onSubmit={absenden}>
      <label htmlFor="zugang-pw" className={s.label}>
        Passwort
      </label>
      <div className={s.zeile}>
        <input
          id="zugang-pw"
          type="password"
          autoComplete="current-password"
          value={passwort}
          onChange={(e) => setPasswort(e.target.value)}
          className={s.eingabe}
          required
        />
        <button type="submit" className={s.knopf} disabled={laeuft}>
          {laeuft ? "Einen Moment …" : "Weiter →"}
        </button>
      </div>
      {fehler && <p className={s.fehler}>{fehler}</p>}
    </form>
  );
}
