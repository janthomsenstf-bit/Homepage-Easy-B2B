// Gemeinsame Logik rund um Anzeigen: Status-Beschriftungen, Vollständigkeits-
// prüfung vor dem Einreichen, Rechte. Wird von API-Routen und UI benutzt.

import type { AnfrageStatus } from "@prisma/client";
import { FELD_FRAGEN, GEMEINSAM_SUCHEND, bedingungenAus, findeKategorie, fragenAnSuchende, leseFragebogen, lueckenIn } from "./kategorien";

// ─── Status ──────────────────────────────────────────────────────

export const STATUS_LABEL: Record<string, string> = {
  entwurf: "Entwurf",
  eingereicht: "Wird geprüft",
  rueckfragen_offen: "Rückfragen offen",
  abgelehnt: "Abgelehnt",
  eingehend: "Wird geprüft",
  aktiv: "Live auf dem Marktplatz",
  interessent_vorhanden: "Interessent vorhanden",
  mehrere_interessenten: "Mehrere Interessenten",
  kontakt_laeuft: "Kontakt läuft",
  vermittelt: "Vermittelt",
  stalled: "Stockt",
  pausiert: "Pausiert",
  archiviert: "Archiviert",
};

export const STATUS_FARBE: Record<string, string> = {
  entwurf: "#a0aec0",
  eingereicht: "#d69e2e",
  rueckfragen_offen: "#c8842c",
  abgelehnt: "#c53030",
  eingehend: "#d69e2e",
  aktiv: "#38a169",
  interessent_vorhanden: "#3182ce",
  mehrere_interessenten: "#3182ce",
  kontakt_laeuft: "#3182ce",
  vermittelt: "#38a169",
  stalled: "#c53030",
  pausiert: "#a0aec0",
  archiviert: "#a0aec0",
};

/** Erklärt dem Unternehmen, was der Status für sie bedeutet. */
export const STATUS_ERKLAERUNG: Record<string, string> = {
  entwurf: "Noch nicht eingereicht. Nur du siehst diese Anzeige.",
  eingereicht: "Wir schauen uns deine Anzeige an und melden uns innerhalb von 48 Stunden.",
  rueckfragen_offen: "Wir haben Rückfragen an dich. Bitte antworte, dann geht es weiter.",
  abgelehnt: "Diese Anzeige haben wir nicht veröffentlicht.",
  eingehend: "Wir schauen uns deine Anzeige an.",
  aktiv: "Deine Anzeige ist öffentlich sichtbar. Interessenten können sich melden.",
  interessent_vorhanden: "Ein Unternehmen hat Interesse bekundet. Wir prüfen die Passung.",
  mehrere_interessenten: "Mehrere Unternehmen haben Interesse. Wir prüfen die Passung.",
  kontakt_laeuft: "Der Kontakt ist hergestellt.",
  vermittelt: "Erfolgreich vermittelt.",
  stalled: "Hier ist länger nichts passiert. Wir melden uns.",
  pausiert: "Diese Anzeige ruht gerade.",
  archiviert: "Diese Anzeige ist abgeschlossen.",
};

/** Status, in denen das Unternehmen die Anzeige noch bearbeiten darf. */
const BEARBEITBAR: string[] = ["entwurf", "rueckfragen_offen"];

export function istBearbeitbar(status: string): boolean {
  return BEARBEITBAR.includes(status);
}

/** Status, in denen die Anzeige öffentlich auf dem Marktplatz erscheint. */
export const OEFFENTLICHE_STATUS: AnfrageStatus[] = [
  "aktiv",
  "interessent_vorhanden",
  "mehrere_interessenten",
] as AnfrageStatus[];

// ─── Vollständigkeitsprüfung ─────────────────────────────────────

export type PflichtFeld = {
  key: string;
  label: string;
  hinweis: string;
};

export const PFLICHTFELDER: PflichtFeld[] = [
  { key: "firmenname", label: "Firmenname", hinweis: "Wie heißt dein Unternehmen?" },
  { key: "standort", label: "Standort", hinweis: "Wo sitzt ihr?" },
  { key: "brancheId", label: "Branche", hinweis: "In welcher Branche seid ihr tätig?" },
  { key: "richtung", label: "Richtung", hinweis: "Suchst du in Dänemark oder in Deutschland?" },
  { key: "ziel", label: "Überschrift", hinweis: "Welche Überschrift soll deine Anzeige bekommen?" },
  { key: "beschreibung", label: "Zusammenarbeit", hinweis: FELD_FRAGEN.beschreibung.label },
  { key: "ansprechpartner", label: "Ansprechpartner", hinweis: "Wer ist eure Ansprechperson?" },
  { key: "email", label: "E-Mail", hinweis: "Unter welcher Adresse erreichen wir dich?" },
];

export type Vollstaendigkeit = {
  vollstaendig: boolean;
  fehlend: PflichtFeld[];
  anteil: number; // 0..1
};

/**
 * Beim Anlegen braucht die Datenbank schon eine Branche. Bis das Unternehmen selbst eine wählt,
 * gilt sie im Entwurf als offen, damit niemand unbemerkt in der falschen Branche landet.
 */
export function brancheGewaehlt(anzeige: { status?: unknown; vorbereitung?: unknown }): boolean {
  if (anzeige.status !== "entwurf") return true;
  const v = anzeige.vorbereitung;
  return Boolean(v && typeof v === "object" && (v as Record<string, unknown>).brancheGewaehlt === true);
}

/** Prüft, ob eine Anzeige eingereicht werden kann. */
export function pruefeVollstaendigkeit(anzeige: Record<string, unknown>): Vollstaendigkeit {
  const fehlend = PFLICHTFELDER.filter((f) => {
    if (f.key === "brancheId" && !brancheGewaehlt(anzeige)) return true;
    const wert = anzeige[f.key];
    if (wert === null || wert === undefined) return true;
    if (typeof wert === "string") return wert.trim().length === 0;
    return false;
  });

  const fragebogen = leseFragebogen(anzeige.vorbereitung);
  // Vor der Umstellung eingereichte Gesuche haben keine Kategorie. Offene Rückfragen
  // dazu lassen sich weiter beantworten, ohne dass alles neu ausgefüllt werden muss.
  const altesGesuch = !fragebogen && anzeige.status === "rueckfragen_offen";
  let gesamt = PFLICHTFELDER.length;
  if (!altesGesuch) {
    gesamt += 2 + GEMEINSAM_SUCHEND.length;
    if (!findeKategorie(fragebogen?.kategorie)) {
      fehlend.unshift({ key: "kategorie", label: "Kategorie", hinweis: "Welche Partnerschaft suchst du?" });
    }
    if (bedingungenAus(anzeige.mustHaves as string | null).length === 0) {
      fehlend.push({ key: "mustHaves", label: "Bedingungen", hinweis: "Was muss dein Partner unbedingt mitbringen?" });
    }
    for (const f of GEMEINSAM_SUCHEND) {
      if (!fragebogen?.antworten[f.key]) fehlend.push({ key: f.key, label: "Zusammenarbeit", hinweis: f.label });
    }
    // Platzhalter aus KI-Vorschlägen dürfen nicht veröffentlicht werden, auch nicht in freiwilligen Antworten.
    const kategorie = findeKategorie(fragebogen?.kategorie);
    const fragen = kategorie && fragebogen ? fragenAnSuchende(kategorie, fragebogen.antworten) : null;
    const texte = [
      ...Object.values(FELD_FRAGEN).map((f) => ({ ...f, wert: anzeige[f.key] })),
      ...(fragen ? [...fragen.gemeinsam, ...fragen.speziell].map((f) => ({ ...f, wert: fragebogen?.antworten[f.key] })) : []),
    ];
    for (const t of texte) {
      const luecken = lueckenIn(t.wert as string | null | undefined);
      if (luecken.length > 0) fehlend.push({ key: t.key, label: "Lücke", hinweis: `${t.label} Bitte noch ergänzen: ${luecken.join(", ")}` });
    }
  }

  return {
    vollstaendig: fehlend.length === 0,
    fehlend,
    anteil: Math.max(0, gesamt - fehlend.length) / gesamt,
  };
}

// ─── Anzeigen-ID ─────────────────────────────────────────────────

/** Erzeugt eine sprechende Anzeigen-ID (EB-2026-4711). */
export function erzeugeAnzeigenId(): string {
  const jahr = new Date().getFullYear();
  const zahl = Math.floor(Math.random() * 9000 + 1000);
  return `EB-${jahr}-${zahl}`;
}

// ─── Beschriftungen ──────────────────────────────────────────────

export const RICHTUNG_LABEL: Record<string, string> = {
  de_dk: "Deutschland → Dänemark",
  dk_de: "Dänemark → Deutschland",
};

export const ART_LABEL: Record<string, string> = {
  lieferant: "Lieferant / Hersteller",
  kunden: "Kunden / Abnehmer",
  kooperation: "Kooperationspartner",
  vertrieb: "Vertrieb / Handelspartner",
};

export const REIFEGRAD_LABEL: Record<string, string> = {
  idee: "Idee",
  konzept: "Konzept",
  bereit: "Bereit",
  sofort: "Sofort startklar",
};
