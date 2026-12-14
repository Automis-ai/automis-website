// Link corto per gli audit mandati a mano (14/12/2026, DM su Reddit): automis.ai/report/<codice> -> il PDF.
// Chiede alla funzione free-audit-site (azione "report") un link firmato valido un'ora e reindirizza lì.
// Codice sconosciuto, PDF già cancellato (30 giorni) o coda irraggiungibile -> la pagina dell'audit gratuito.
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const API_URL = process.env.FREE_AUDIT_API_URL;
const API_SECRET = process.env.FREE_AUDIT_API_SECRET;

function go(url) {
  const res = NextResponse.redirect(url, 302);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function GET(req, { params }) {
  const code = String(params?.code || "").toLowerCase();
  const fallback = new URL("/free-ai-audit", req.url);
  if (!/^[a-z0-9]{6,12}$/.test(code) || !API_URL || !API_SECRET) return go(fallback);
  try {
    const r = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-free-audit-secret": API_SECRET },
      body: JSON.stringify({ action: "report", code }),
      cache: "no-store",
    });
    const d = await r.json().catch(() => ({}));
    if (r.ok && d.ok && typeof d.url === "string" && d.url.startsWith("https://")) return go(d.url);
  } catch {
    /* coda irraggiungibile: meglio la pagina dell'audit che un errore */
  }
  return go(fallback);
}
