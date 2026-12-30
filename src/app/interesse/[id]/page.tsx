import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import InteresseSeite from "@/components/anzeige/InteresseSeite";
import { OEFFENTLICHE_STATUS, ART_LABEL } from "@/lib/anzeigen";
import { bedingungenAus, findeKategorie, leseFragebogen } from "@/lib/kategorien";

export const metadata = { title: "Interesse bekunden – Easy B2B" };

export default async function InteressePage({ params }: { params: { id: string } }) {
  const anfrage = await prisma.anfrage.findFirst({
    where: { OR: [{ id: params.id }, { anzeigenId: params.id }] },
    include: { branche: true },
  });

  if (
    !anfrage ||
    !OEFFENTLICHE_STATUS.includes(anfrage.status) ||
    (anfrage.sichtbarkeit !== "oeffentlich" && anfrage.sichtbarkeit !== "anonym")
  ) {
    notFound();
  }

  const kategorie = findeKategorie(leseFragebogen(anfrage.vorbereitung)?.kategorie);

  return (
    <>
      <Nav />
      <InteresseSeite
        anfrageId={anfrage.id}
        anzeigenId={anfrage.anzeigenId}
        richtung={anfrage.richtung}
        branche={anfrage.branche.name}
        artLabel={kategorie?.titel ?? ART_LABEL[anfrage.art] ?? ""}
        ziel={anfrage.ziel}
        kategorie={kategorie?.key ?? null}
        bedingungen={[...(anfrage.partnerErwartungen ?? []), ...bedingungenAus(anfrage.mustHaves)]}
      />
      <Footer />
    </>
  );
}
