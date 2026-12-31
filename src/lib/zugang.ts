// Passwortschutz, solange die Seite noch nicht öffentlich ist.
// Aktiv nur, wenn in Vercel die Umgebungsvariable SEITEN_PASSWORT gesetzt ist.
export const ZUGANG_COOKIE = "eb_zugang";

export async function zugangsWert(passwort: string): Promise<string> {
  const daten = new TextEncoder().encode("easy-b2b-zugang:" + passwort);
  const hash = await crypto.subtle.digest("SHA-256", daten);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
