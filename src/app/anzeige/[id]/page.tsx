import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import AnzeigeAnsicht, { type Vorbereitung } from "@/components/anzeige/AnzeigeAnsicht";
import { OEFFENTLICHE_STATUS, ART_LABEL } from "@/lib/anzeigen";
import { findeKategorie, leseFragebogen } from "@/lib/kategorien";

interface AnzeigeDetailProps {
  params: { id: string };
}

export default async function AnzeigeDetailPage({ params }: AnzeigeDetailProps) {
  const anfrage = await prisma.anfrage.findFirst({
    where: { OR: [{ id: params.id }, { anzeigenId: params.id }] },
    include: { branche: true },
  });

  if (!anfrage) notFound();

  // Gesuche sind grundsätzlich anonym (Entscheidung 02 vom 21.12.2026).
  if (
    !OEFFENTLICHE_STATUS.includes(anfrage.status) ||
    (anfrage.sichtbarkeit !== "oeffentlich" && anfrage.sichtbarkeit !== "anonym")
  ) {
    notFound();
  }

  const score =
    anfrage.reifegradScore ||
    ({ idee: 2, konzept: 5, bereit: 7, sofort: 10 } as Record<string, number>)[anfrage.reifegrad] ||
    5;

  const fragebogen = leseFragebogen(anfrage.vorbereitung);

  return (
    <>
      <Nav />
      <AnzeigeAnsicht
        a={{
          anzeigenId: anfrage.anzeigenId,
          richtung: anfrage.richtung,
          branche: anfrage.branche.name,
          artLabel: findeKategorie(fragebogen?.kategorie)?.titel ?? ART_LABEL[anfrage.art] ?? "",
          standort: anfrage.standort,
          ziel: anfrage.ziel,
          beschreibung: anfrage.beschreibung,
          motivation: anfrage.motivation,
          ziele: anfrage.ziele ?? [],
          partnerErwartungen: anfrage.partnerErwartungen ?? [],
          mustHaves: anfrage.mustHaves,
          niceToHaves: anfrage.niceToHaves,
          zielgruppe: anfrage.zielgruppe ?? [],
          vorbereitung: anfrage.vorbereitung as Vorbereitung | null,
          fragebogen,
          reifegradScore: score,
          reifegradBeschreibung: anfrage.reifegradBeschreibung,
          projektStart: anfrage.projektStartDatum,
          projektEnde: anfrage.projektEndDatum,
          erstgespraechBis: anfrage.erstgespraechFristDatum,
          gueltigBis: anfrage.gueltigBis,
          eingestellt: anfrage.eingereichtAm ?? anfrage.createdAt,
        }}
      />
      <Footer />
    </>
  );
}
