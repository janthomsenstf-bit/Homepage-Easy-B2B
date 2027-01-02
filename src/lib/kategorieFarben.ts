import type { IconName } from './icons'
import type { KategorieKey } from './kategorien'

/**
 * Farbe, Icon und Kurzname je Kooperationsart. Farbe steht nie allein, das Icon und das Wort sind immer dabei.
 * Weiße Schrift ist auf allen Farben gut lesbar (Kontrast mindestens 4,5).
 */
export const KATEGORIE_LOOK: Record<KategorieKey, { farbe: string; icon: IconName; kurz: string }> = {
  vertrieb: { farbe: '#1D66AD', icon: 'vertrieb', kurz: 'Vertrieb' },
  lieferung: { farbe: '#85552A', icon: 'lieferung', kurz: 'Lieferung & Produktion' },
  einkauf: { farbe: '#0F6F78', icon: 'einkauf', kurz: 'Einkaufsquellen' },
  projekt: { farbe: '#BF5212', icon: 'projekt', kurz: 'Projekt' },
  service: { farbe: '#26764F', icon: 'service', kurz: 'Service' },
  entwicklung: { farbe: '#74489E', icon: 'entwicklung', kurz: 'Entwicklung' },
  bildung: { farbe: '#A62F68', icon: 'bildung', kurz: 'Bildung' },
  anderes: { farbe: '#5B6473', icon: 'anderes', kurz: 'Etwas anderes' },
}
