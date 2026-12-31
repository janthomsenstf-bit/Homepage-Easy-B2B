import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { istOperator } from "@/lib/session";
import { MITGLIED_STATUS, type MitgliedStatusKey } from "@/lib/netzwerk";

/** PATCH /api/dashboard/netzwerk/:id — Mitglied freigeben, pausieren oder ablehnen. */
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  if (!(await istOperator())) return NextResponse.json({ error: "Kein Zugriff" }, { status: 403 });
  const body = await request.json().catch(() => ({}));
  const status = body?.status;
  if (typeof status !== "string" || !Object.keys(MITGLIED_STATUS).includes(status)) {
    return NextResponse.json({ error: "Unbekannter Status" }, { status: 400 });
  }
  try {
    const { count } = await prisma.netzwerkmitglied.updateMany({
      where: { id: params.id },
      data: { status: status as MitgliedStatusKey },
    });
    if (count === 0) return NextResponse.json({ error: "Mitglied nicht gefunden" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[Dashboard Netzwerk] Status:", error);
    return NextResponse.json({ error: "Der Status konnte nicht geändert werden." }, { status: 500 });
  }
}
