// Stato di un audit per la schermata di attesa: GET ?id=&key= -> status, steps, readyBy.
// Legge dalla coda tramite la funzione free-audit-site (solo lo stato di questo audit); il browser conosce solo id + key.
export const dynamic = "force-dynamic";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const KEY_RE = /^[0-9a-f]{32}$/i;
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id") || "";
  const key = searchParams.get("key") || "";
  if (!UUID_RE.test(id) || !KEY_RE.test(key)) return json({ ok: false, error: "ref" }, 400);
  const url = process.env.FREE_AUDIT_API_URL;
  const secret = process.env.FREE_AUDIT_API_SECRET;
  if (!url || !secret) return json({ ok: false, error: "not_configured" }, 501);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-free-audit-secret": secret },
      body: JSON.stringify({ action: "status", id, key }),
      cache: "no-store",
    });
    if (res.status === 404) return json({ ok: false, error: "not_found" }, 404);
    if (!res.ok) {
      console.error("[free-audit/status] coda non ok:", res.status);
      return json({ ok: false, error: "server" }, 502);
    }
    const row = await res.json();
    const readyBy = row.hold_until ? new Date(new Date(row.hold_until).getTime() + 30 * 60000).toISOString() : null;
    return json({ ok: true, status: row.status, steps: row.steps, readyBy });
  } catch (err) {
    console.error("[free-audit/status] errore:", err);
    return json({ ok: false, error: "server" }, 500);
  }
}
