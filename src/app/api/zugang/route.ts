import { NextRequest, NextResponse } from "next/server";
import { ZUGANG_COOKIE, zugangsWert } from "@/lib/zugang";

export async function POST(request: NextRequest) {
  const soll = process.env.SEITEN_PASSWORT;
  if (!soll) return NextResponse.json({ ok: true });

  const body = await request.json().catch(() => ({}));
  const passwort = String(body.passwort || "");
  if (passwort !== soll) {
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: "Das Passwort stimmt leider nicht." }, { status: 401 });
  }

  const antwort = NextResponse.json({ ok: true });
  antwort.cookies.set(ZUGANG_COOKIE, await zugangsWert(soll), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return antwort;
}
