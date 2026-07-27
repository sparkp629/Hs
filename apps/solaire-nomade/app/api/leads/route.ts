import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const firstName = String(body.firstName ?? "").trim().slice(0, 60);
    const email = String(body.email ?? "").trim().toLowerCase().slice(0, 254);
    const consent = body.consent === true;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!firstName || !emailOk || !consent) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

    const lead = { firstName, email, consent, source: String(body.source ?? "popup").slice(0, 80), path: String(body.path ?? "/").slice(0, 200), consentedAt: new Date().toISOString(), policyVersion: "2026-07-25" };
    await put(`subscribers/${Date.now()}-${crypto.randomUUID()}.json`, JSON.stringify(lead), { access: "private", contentType: "application/json", addRandomSuffix: false });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Inscription indisponible" }, { status: 500 });
  }
}
