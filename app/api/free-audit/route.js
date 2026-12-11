// Audit IA gratuito (10/12/2026): registra la richiesta in GoHighLevel.
// Due chiamate dalla pagina:
//   kind "request": link del sito o della scheda Maps + email (+ nome) -> contatto, tag, nota con il link.
//   kind "details": le risposte facoltative della schermata di attesa -> nota sullo stesso contatto.
// Stesso schema di /api/tool-capture (upsert + nota).
// La coda vera sta su Supabase; il sito ci arriva SOLO dalla funzione free-audit-site (FREE_AUDIT_API_URL +
// FREE_AUDIT_API_SECRET), che sa fare tre cose: registrare, leggere lo stato di un audit, salvare le risposte facoltative.
// La chiave del database resta su Supabase. GHL è best effort.
// Senza le variabili (o se la coda non risponde) vale il vecchio percorso solo GHL.
const GHL_UPSERT_URL = "https://services.leadconnectorhq.com/contacts/upsert";
const ghlNotesUrl = (contactId) => `https://services.leadconnectorhq.com/contacts/${contactId}/notes`;
const GHL_NOTE_USER_ID = process.env.GHL_USER_ID || "YabuGXVJOw3apas82kit";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const LOCALES = new Set(["en", "it", "pt"]);
const clip = (v, n) => String(v ?? "").trim().slice(0, n);
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });

// I testi dell'audit si scrivono SOLO con l'abbonamento Claude (decisione di Arcangelo, 11/12/2026), quindi valgono le sue
// finestre (memoria claude-usage-windows-night-jobs): tra le 23 e le 8 di Lisbona non parte niente, la richiesta resta in
// coda e l'audit esce la mattina entro le 8:30. Di giorno la promessa è «entro 30 minuti».
const QUEUE_AT_NIGHT = true;
const NIGHT_FROM = 23;
const NIGHT_TO = 8;
const READY_AT = { h: 8, m: 30 };

function lisbonParts(d) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const o = Object.fromEntries(f.formatToParts(d).map((x) => [x.type, x.value]));
  return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour, mi: +o.minute };
}

// null di giorno; di notte l'ora (ISO, UTC) entro cui arriva l'audit, cioè le 8:30 di Lisbona.
function nightReadyBy(now = new Date()) {
  if (!QUEUE_AT_NIGHT) return null;
  const p = lisbonParts(now);
  if (p.h < NIGHT_FROM && p.h >= NIGHT_TO) return null;
  // giorno di Lisbona in cui esce l'audit: oggi se è già dopo mezzanotte, domani se sono le 23
  const base = Date.UTC(p.y, p.mo - 1, p.d + (p.h >= NIGHT_FROM ? 1 : 0), READY_AT.h, READY_AT.m);
  // Lisbona è UTC+0 d'inverno e UTC+1 d'estate: si corregge con lo scarto vero di quell'istante
  const q = lisbonParts(new Date(base));
  const offsetMin = (q.h - READY_AT.h) * 60 + (q.mi - READY_AT.m);
  return new Date(base - offsetMin * 60000).toISOString();
}

const API_URL = process.env.FREE_AUDIT_API_URL;
const API_SECRET = process.env.FREE_AUDIT_API_SECRET;
const queueApi = (body) =>
  fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json", "x-free-audit-secret": API_SECRET }, body: JSON.stringify(body) });
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const KEY_RE = /^[0-9a-f]{32}$/i;

const MAPS_RE = /^(https?:\/\/)?([\w-]+\.)*(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|g\.page|share\.google)(\/|\?|#|$)/i;

// Sito o link Maps. Ritorna { norm } oppure null. Solo http/https, hostname con punto e TLD di sole lettere,
// niente IP, localhost, .local, .internal, né user@host.
function parseSite(raw) {
  const s = String(raw || "").trim();
  if (!s || s.length > 500 || /\s/.test(s)) return null;
  if (MAPS_RE.test(s)) return { norm: s.toLowerCase() };
  if (/^[a-z][a-z0-9+.-]*:/i.test(s) && !/^https?:\/\//i.test(s)) return null; // altri schemi (file:, javascript:, ftp:, host:porta compreso)
  const rest = s.replace(/^https?:\/\//i, "");
  const authority = rest.split(/[/?#]/)[0];
  if (!authority || authority.includes("@") || authority.includes(":") || authority.startsWith("[")) return null;
  const host = authority.toLowerCase();
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host)) return null;
  const labels = host.split(".");
  if (!/^[a-z]{2,}$/.test(labels[labels.length - 1])) return null;
  if (["localhost", "local", "internal"].includes(labels[labels.length - 1])) return null;
  if (labels.some((l) => !l || l.startsWith("-") || l.endsWith("-"))) return null;
  const bare = host.replace(/^(www|m)\./, "");
  // Profilo Instagram/Facebook: la chiave dei doppioni include il profilo, non solo il dominio (audit online, 11/12).
  if (bare === "instagram.com" || bare === "facebook.com") {
    const handle = (rest.slice(authority.length).split(/[?#]/)[0].split("/").filter(Boolean)[0] || "").toLowerCase();
    return { norm: handle ? `${bare}/${handle}` : bare };
  }
  return { norm: bare };
}

// IP del visitatore: lo trasforma in impronta (sha256 + sale) la funzione su Supabase, qui non si salva.
function clientIp(req) {
  return (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || (req.headers.get("x-real-ip") || "").trim() || "";
}

// Registra la richiesta in coda. Ritorna { ok:true, id, key, readyBy } | { ok:false, error } | null (coda non disponibile: fallback).
async function submitToQueue({ locale, email, name, site, norm, from, ip }) {
  if (!API_URL || !API_SECRET) {
    console.error("[free-audit] FREE_AUDIT_API_URL / FREE_AUDIT_API_SECRET mancanti, uso il percorso solo GHL");
    return null;
  }
  try {
    const res = await queueApi({ action: "submit", locale, email, name, site, site_norm: norm, from, ip });
    if (!res.ok) {
      console.error("[free-audit] free_audit_submit non ok:", res.status);
      return null;
    }
    const d = await res.json();
    const r = Array.isArray(d) ? d[0] : d;
    if (r && r.ok === false) return { ok: false, error: r.error };
    if (r && r.ok && r.id && r.key) return { ok: true, id: r.id, key: r.key, readyBy: r.ready_by || null, duplicate: !!r.duplicate };
    console.error("[free-audit] risposta RPC inattesa");
    return null;
  } catch (err) {
    console.error("[free-audit] free_audit_submit errore:", err);
    return null;
  }
}

// Upsert contatto + nota su GHL. Ritorna "ok" | "missing" (variabili assenti) | "fail".
async function ghlSync({ kind, email, name, locale, note }) {
  const token = process.env.GHL_API_KEY;
  const locationId = process.env.GHL_LOCATION_ID;
  if (!token || !locationId) return "missing";
  const headers = {
    Authorization: `Bearer ${token}`,
    Version: "2021-07-28",
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  try {
    const res = await fetch(GHL_UPSERT_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        locationId,
        email,
        name: name || undefined,
        tags: kind === "request" ? ["free-ai-audit", `free-ai-audit-${locale}`, "consenso-email"] : ["free-ai-audit-details"],
        source: `free-ai-audit-${locale}`,
      }),
    });
    if (!res.ok) {
      console.error("[free-audit] GHL upsert failed:", res.status, await res.text());
      return "fail";
    }
    const data = await res.json().catch(() => null);
    const contactId = data?.contact?.id || data?.id;
    if (contactId) {
      await fetch(ghlNotesUrl(contactId), {
        method: "POST",
        headers,
        body: JSON.stringify({ body: note, userId: GHL_NOTE_USER_ID }),
      }).catch((err) => console.error("[free-audit] GHL note error:", err));
    }
    return "ok";
  } catch (err) {
    console.error("[free-audit] error:", err);
    return "fail";
  }
}

export async function POST(req) {
  let body;
  try {
    body = (await req.json()) || {};
  } catch {
    return json({ ok: false, error: "bad_json" }, 400);
  }
  // Campo esca: i bot lo riempiono, le persone non lo vedono (nel form si chiama fa_hp_note, qui arriva come `hp`).
  if (body.hp) return json({ ok: true });

  const kind = body.kind === "details" ? "details" : "request";
  let locale = LOCALES.has(body.locale) ? body.locale : "en";
  let email = clip(body.email, 200).toLowerCase();
  let name = clip(body.name, 120);

  let note;
  let readyBy = null;
  let queue = null;
  if (kind === "request") {
    if (!EMAIL_RE.test(email)) return json({ ok: false, error: "email" }, 400);
    const site = clip(body.site, 500);
    const parsed = parseSite(site);
    if (!parsed) return json({ ok: false, error: "site" }, 400);
    // Spunta obbligatoria come nel form delle guide (Luca, 04/12): la base giuridica delle email è il consenso.
    if (body.consent !== true) return json({ ok: false, error: "consent" }, 400);
    const from = clip(body.from, 20) || "pagina audit";
    queue = await submitToQueue({ locale, email, name, site, norm: parsed.norm, from, ip: clientIp(req) });
    if (queue && queue.ok === false) {
      if (queue.error === "rate") return json({ ok: false, error: "rate" }, 429);
      if (queue.error === "closed") return json({ ok: false, error: "closed" }, 503);
      queue = null;
    }
    readyBy = queue ? queue.readyBy : nightReadyBy();
    note = `Audit IA gratuito richiesto${queue ? ` (id ${queue.id})` : ""}\nLink: ${site}\nDa: ${from} (${locale})\nConsenso email: sì${readyBy ? `\nIn coda notturna, esce entro: ${readyBy}` : ""}`;
  } else {
    const id = String(body.id || "");
    const key = String(body.key || "");
    if (!UUID_RE.test(id) || !KEY_RE.test(key)) return json({ ok: false, error: "ref" }, 400);
    const goal = clip(body.goal, 120);
    const n1 = clip(body.n1, 20);
    const n2 = clip(body.n2, 20);
    const lines = [`Audit IA gratuito: risposte facoltative (id ${id})`];
    if (goal) lines.push(`Obiettivo: ${goal}`);
    if (n1) lines.push(`Richieste di nuovi clienti al mese: ${n1}`);
    if (n2) lines.push(`Valore medio di un cliente: ${n2}`);
    if (lines.length === 1) return json({ ok: true });
    // Review 11/12: GHL solo se id + key esistono in coda (una volta per richiesta), con l'email salvata in coda e
    // mai quella del browser. Senza coda non c'è niente da verificare: nessuna scrittura in GHL.
    if (!API_URL || !API_SECRET) return json({ ok: true });
    let row = null;
    try {
      const res = await queueApi({ action: "details", id, key, details: { goal, n1, n2 } });
      if (res.ok) row = await res.json();
      else if (res.status !== 404) console.error("[free-audit] dettagli non salvati:", res.status);
    } catch (err) {
      console.error("[free-audit] dettagli errore:", err);
    }
    if (!row?.ok || !row.email) return json({ ok: true });
    email = String(row.email).toLowerCase();
    name = row.name || "";
    if (LOCALES.has(row.locale)) locale = row.locale;
    note = lines.join("\n");
  }

  // GHL: best effort. Con la coda un errore non rompe la risposta; senza coda vale il comportamento di prima.
  const ghl = EMAIL_RE.test(email) ? await ghlSync({ kind, email, name, locale, note }) : "skip";
  if (queue?.ok) return json({ ok: true, id: queue.id, key: queue.key, readyBy });
  if (kind === "details") return json({ ok: true });
  if (ghl === "missing") {
    // In locale (anteprima) niente GHL: la pagina va avanti senza creare contatti veri.
    if (process.env.NODE_ENV !== "production") {
      console.warn("[free-audit] GHL non configurato, richiesta non registrata (anteprima):", kind, email);
      return json({ ok: true, preview: true, readyBy });
    }
    console.error("[free-audit] GHL_API_KEY / GHL_LOCATION_ID mancanti");
    return json({ ok: false, error: "not_configured" }, 501);
  }
  if (ghl === "fail") return json({ ok: false, error: "crm" }, 502);
  return json({ ok: true, readyBy });
}
