// Je Kooperationsart eine Musteranzeige für die Startseite. Reihenfolge wie in kategorien.ts.
import type { MusterDaten } from './typ'
import { VERTRIEB } from './vertrieb'
import { LIEFERUNG } from './lieferung'
import { EINKAUF } from './einkauf'
import { PROJEKT } from './projekt'
import { SERVICE } from './service'
import { ENTWICKLUNG } from './entwicklung'
import { BILDUNG } from './bildung'
import { ANDERES } from './anderes'

export type { MusterDaten } from './typ'
export const MUSTER_ANZEIGEN: MusterDaten[] = [VERTRIEB, LIEFERUNG, EINKAUF, PROJEKT, SERVICE, ENTWICKLUNG, BILDUNG, ANDERES]
