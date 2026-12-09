// Variante «solo email» delle guide (test A/B, link con ?via=mail): la persona lascia l'email, la guida si apre subito
// e il contatto entra in GoHighLevel per i flussi email.
//
//   POST /api/guide-email {email, nome?, code | slug, consenso, fonte, target?, pagina?, p?, rif?, company}
//     contatto GHL per email (upsert) -> campi guide_ricevute (unione, senza doppioni), guida_codice, guida_fonte, guide_link
//     -> tag (via-email, guida-<codice>, ruolo-<x>, letto-<CODICE>, guide-2piu / interesse-alto, consenso-email)
//     -> tag-trigger `guida_email_richiesta` tolto e rimesso (fa partire il workflow; NON se la guida era già ricevuta)
//     -> cookie `ga_lettore` con l'hash dell'email.
//     Con avvisami:true (guida non ancora uscita): solo nome, nota di consenso e tag avvisa-email, avvisa-<codice>, consenso-email.
//     Con `rif` (codice ?p= del link personale): tag `rif-<codice>` + riga nella nota di consenso.
//     La spunta è obbligatoria (senza: 400 consent_required). NOTA sul contatto con data, testo esatto, pagina e guida (prova del consenso).
//
// Freno per IP e per email, campo trappola: come lib/guideLeggi.js. Le dipendenze arrivano da fuori (fetch, catalogo, env,
// orologio): la route le passa vere, scripts/test-guide-email.mjs le passa finte.
import { READER_COOKIE, READER_TTL_MS, hashEmail, makeReaderToken } from "./guideGate.js";
import { BLOCK_SET_COOKIE, annotaBlocco, hashBloccato, marchiato } from "./guideBlocco.js";
import { clientIp, cookieBloccato, cookieHeader, parseReceived, readCookie, readerSession, reply, tooMany } from "./guideLeggi.js";
import { TARGETS } from "./guideCorrelate.js";
import { CONSENSO_AVVISO_TESTO, CONSENSO_TESTO } from "./guideEmailTesti.js";
import { parseRif } from "./guideWa.js";

const GHL_BASE_DEFAULT = "https://services.leadconnectorhq.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CODE_RE = /^[A-Z]\d{1,2}$/;
const IP_LIMIT = 6;
const IP_WINDOW_MS = 10 * 60 * 1000;
const EMAIL_LIMIT = 4;
const EMAIL_WINDOW_MS = 10 * 60 * 1000;

export const TRIGGER_TAG = "guida_email_richiesta"; // fa partire il workflow GHL (tolto e rimesso a ogni richiesta)
export const TAG_2PIU = "guide-2piu"; // 2 o più guide ricevute
export const TAG_ALTO = "interesse-alto"; // 3 o più (stessa soglia del bot WhatsApp)
export const FIELDS = { received: "guide_ricevute", code: "guida_codice", source: "guida_fonte", link: "guide_link" };

const RUOLO_PER_CODICE = { R2: "ceo", R1: "cfo", S4: "studi", S1: "studi" };
const hits = { ip: new Map(), email: new Map() };
let cachedFields; // { nome: id } cercati per nome, una volta per istanza

export function _resetForTests() {
  hits.ip.clear();
  hits.email.clear();
  cachedFields = undefined;
}

const ghlHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
  Version: "2021-07-28",
  "Content-Type": "application/json",
  Accept: "application/json",
});

/** Ruolo per il tag: dal codice della guida, altrimenti dal target della pagina (cfo/ceo/studi), altrimenti «altro». */
export function ruoloPer(code, target) {
  return RUOLO_PER_CODICE[code] || (TARGETS[target] ? String(target) : "altro");
}

/** LO dalla pagina breve /it/guide/<target> (o fonte=lo), IG se ?da=ig, altrimenti WEB. */
export function fontePer(fonte, target) {
  const f = String(fonte || "").trim().toUpperCase();
  if (f === "IG") return "IG";
  return TARGETS[target] || f === "LO" ? "LO" : "WEB";
}

// Campi personalizzati trovati PER NOME, una volta per istanza. Quelli che mancano restano fuori dalla mappa.
async function fieldIds(f, base, token, locationId) {
  if (cachedFields) return cachedFields;
  const res = await f(`${base}/locations/${locationId}/customFields`, { headers: ghlHeaders(token) });
  if (!res.ok) throw new Error(`customFields ${res.status}`);
  const data = await res.json().catch(() => ({}));
  const out = {};
  for (const [key, name] of Object.entries(FIELDS)) {
    const m = (data.customFields || []).find((c) => {
      const k = String(c.fieldKey || "").toLowerCase();
      const n = String(c.name || "").toLowerCase().replace(/\s+/g, "_");
      return k.endsWith(name) || n === name;
    });
    if (m) out[key] = m.id;
  }
  if (out.received) cachedFields = out; // non si memorizza un risultato senza il campo obbligatorio
  return out;
}

// Pagina da cui arriva la richiesta, senza query (niente ?p= nella nota): dal body, altrimenti dal Referer.
function pagePath(body, req) {
  let v = typeof body.pagina === "string" ? body.pagina : "";
  if (!v) {
    try { v = new URL(req.headers.get("referer") || "").pathname; } catch { v = ""; }
  }
  v = v.split(/[?#]/)[0].replace(/[\u0000-\u001f<>]/g, "").slice(0, 200);
  return v.startsWith("/") ? v : "";
}

// Nome scritto nel modulo -> { first, last } per GHL. Vuoto se sembra spazzatura (cifre, @, link) o troppo lungo:
// il nome serve al saluto delle mail, meglio «Ciao,» che «Ciao asdf123,». Tutto minuscolo o tutto maiuscolo -> iniziali maiuscole.
export function nomePulito(v) {
  let s = typeof v === "string" ? v.normalize("NFC").replace(/[\p{Cf}\p{Cc}]/gu, "").replace(/\s+/g, " ").trim() : "";
  if (!s || s.length > 60 || !/\p{L}/u.test(s) || /\S\.\S/.test(s) || /[0-9@:/\\<>{}[\]_=+*#$%&|~^"]/.test(s)) return { first: "", last: "" };
  // Ogni parola tutta minuscola o tutta maiuscola -> iniziale maiuscola; le parole miste (McDonald) restano come sono.
  s = s.split(" ").map((w) => (w === w.toLowerCase() || w === w.toUpperCase() ? w.toLowerCase().replace(/(^|['’-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : w)).join(" ");
  const [first, ...rest] = s.split(" ");
  return { first, last: rest.join(" ") };
}

/**
 * POST /api/guide-email
 * @param {Request} req
 * @param {{ fetchImpl?: typeof fetch, catalog: Array<{code:string,slug:string,pronta:boolean}>, env?: object, now?: () => number }} deps
 */
export async function handleGuideEmail(req, deps) {
  const f = deps.fetchImpl || fetch;
  const env = deps.env || process.env;
  const now = (deps.now || Date.now)();

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return reply(400, { error: "invalid" });

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const slugIn = typeof body.slug === "string" ? body.slug.trim().toLowerCase() : "";
  const codeIn = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
  // «Avvisami»: guida non ancora uscita (avvisami: true) -> si salva solo il contatto con l'avviso, nessuna guida e nessun workflow.
  const avvisami = body.avvisami === true;
  const entry = deps.catalog.find((g) => (avvisami ? !g.pronta : g.pronta) && ((codeIn && CODE_RE.test(codeIn) && g.code === codeIn) || (slugIn && SLUG_RE.test(slugIn) && g.slug === slugIn)));

  // Campo trappola per i bot: finto ok, nessuna chiamata a nessuno (e nessun cookie).
  if (typeof body.company === "string" && body.company.trim()) return reply(200, avvisami ? { ok: true, avvisato: true } : { ok: true, slug: entry?.slug || slugIn });

  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return reply(400, { error: "invalid_email" });
  if (!entry) return reply(400, { error: "invalid_guide" });
  // Spunta obbligatoria (deciso da Luca il 04/12): senza, nessun contatto, nessuna guida.
  if (body.consenso !== true) return reply(400, { error: "consent_required" });
  // Il nome è facoltativo per il server (pagine vecchie in cache non lo mandano), ma se arriva deve essere un nome:
  // con un nome scartato il saluto delle mail diventerebbe «Ciao ,».
  if (body.nome !== undefined && !nomePulito(body.nome).first) return reply(400, { error: "invalid_name" });

  if (tooMany(hits.ip, clientIp(req), IP_LIMIT, IP_WINDOW_MS, now) ||
      tooMany(hits.email, email, EMAIL_LIMIT, EMAIL_WINDOW_MS, now)) {
    return reply(429, { error: "too_many" });
  }

  const token = env.GHL_API_KEY;
  const locationId = env.GHL_LOCATION_ID;
  const emailHash = hashEmail(email, env);
  if (!token || !locationId || !emailHash) {
    console.warn("guide-email: GHL_API_KEY / GHL_LOCATION_ID / GUIDE_GATE_SECRET not set");
    return reply(501, { error: "not_configured" });
  }
  // Persona bloccata (email, cookie del lettore o browser già segnato): niente contatto, niente guida.
  if (marchiato(req) || hashBloccato(emailHash, env) || cookieBloccato(req, env)) {
    annotaBlocco("email", clientIp(req));
    return reply(502, { error: "upstream" }, { "Set-Cookie": BLOCK_SET_COOKIE });
  }
  const base = env.GHL_API_BASE || GHL_BASE_DEFAULT;
  const site = String(env.GUIDE_SITE_URL || "https://automis.ai").replace(/\/+$/, "");
  const target = typeof body.target === "string" ? body.target.trim().toLowerCase() : "";
  const consenso = body.consenso === true;
  // Codice del link personale dell'outreach LinkedIn (?p=): si salva come tag `rif-<codice>` e nella nota, così il contatto si lega al profilo.
  const rif = parseRif(body.rif);

  try {
    const ids = await fieldIds(f, base, token, locationId);
    if (!ids.received) {
      console.error("guide-email: custom field 'guide_ricevute' not found in GHL");
      return reply(501, { error: "not_configured" });
    }
    for (const [key, name] of Object.entries(FIELDS)) if (!ids[key]) console.warn(`guide-email: custom field '${name}' not found in GHL, skipped`);

    // 1) contatto per email
    const up = await f(`${base}/contacts/upsert`, {
      method: "POST",
      headers: ghlHeaders(token),
      body: JSON.stringify({ locationId, email, source: "guide-email" }),
    });
    if (!up.ok) {
      console.error("guide-email: upsert failed:", up.status);
      return reply(502, { error: "upstream" });
    }
    const upData = await up.json().catch(() => null);
    const contactId = upData?.contact?.id || upData?.id;
    if (!contactId) {
      console.error("guide-email: no contact id in upsert response");
      return reply(502, { error: "upstream" });
    }

    // 1b) guida non ancora uscita: nome, nota di consenso, tag di avviso. Niente tag-trigger (non parte nessuna mail), niente
    // guide_ricevute, niente cookie del lettore, e niente `via-email` (misura solo chi ha richiesto una guida vera).
    if (avvisami) {
      const fullA = await f(`${base}/contacts/${contactId}`, { headers: ghlHeaders(token) });
      if (!fullA.ok) throw new Error(`contact ${fullA.status}`);
      const contactA = (await fullA.json().catch(() => ({})))?.contact || {};
      const haveA = new Set((contactA.tags || []).map((t) => String(t).toLowerCase()));
      const nomeA = nomePulito(body.nome);
      if (nomeA.first && !contactA.firstName) {
        const naming = { firstName: nomeA.first };
        if (nomeA.last && !contactA.lastName) naming.lastName = nomeA.last;
        const putA = await f(`${base}/contacts/${contactId}`, { method: "PUT", headers: ghlHeaders(token), body: JSON.stringify(naming) });
        if (!putA.ok) {
          console.error("guide-email: avvisami name update failed:", putA.status);
          return reply(502, { error: "upstream" });
        }
      }
      const tagGuida = `avvisa-${entry.code.toLowerCase()}`;
      if (!haveA.has(tagGuida)) {
        const lines = [
          "Consenso email per l'avviso di una guida non ancora uscita (spunta non preselezionata, obbligatoria, variante guide ?via=mail)",
          `Data e ora: ${new Date(now).toISOString()}`,
          `Testo: «${CONSENSO_AVVISO_TESTO}»`,
          `Pagina: ${pagePath(body, req) || "non disponibile"}`,
          `Guida: ${entry.code}`,
          ...(rif ? [`Riferimento link personale: ${rif}`] : []),
        ];
        const nrA = await f(`${base}/contacts/${contactId}/notes`, { method: "POST", headers: ghlHeaders(token), body: JSON.stringify({ body: lines.join("\n") }) });
        if (!nrA.ok) {
          console.error("guide-email: avvisami consent note failed:", nrA.status);
          return reply(502, { error: "upstream" });
        }
      }
      const tagsA = ["avvisa-email", tagGuida, "consenso-email", ...(rif ? [`rif-${rif}`] : [])].filter((t) => !haveA.has(t));
      if (tagsA.length) {
        const tgA = await f(`${base}/contacts/${contactId}/tags`, { method: "POST", headers: ghlHeaders(token), body: JSON.stringify({ tags: tagsA }) });
        if (!tgA.ok) {
          console.error("guide-email: avvisami tags failed:", tgA.status);
          return reply(502, { error: "upstream" });
        }
      }
      return reply(200, { ok: true, avvisato: true });
    }

    // 2) guide già ricevute (rilette per id: l'upsert non sempre porta i campi) + questa
    const full = await f(`${base}/contacts/${contactId}`, { headers: ghlHeaders(token) });
    if (!full.ok) throw new Error(`contact ${full.status}`);
    const contact = (await full.json().catch(() => ({})))?.contact || {};
    const cf = (contact.customFields || []).find((c) => c.id === ids.received);
    const received = [...new Set([...parseReceived(cf?.value ?? cf?.field_value), entry.code])];

    // Rientro (il codice c'è già: la persona torna da un altro dispositivo): niente campi, niente tag-trigger, così GHL non
    // rimanda la mail di consegna. Si aggiorna solo il cookie; il consenso si registra comunque se spuntato e non c'era già.
    const rientro = parseReceived(cf?.value ?? cf?.field_value).includes(entry.code);
    const have = new Set((contact.tags || []).map((t) => String(t).toLowerCase()));
    const tags = [];

    if (!rientro) {
      // guide_ricevute NON qui: si scrive per ultimo (passo 6), così se un passo dopo fallisce il ritentativo
      // non viene scambiato per un rientro e tag + trigger si rifanno. Gli altri campi servono prima del trigger (guide_link in E0).
      const customFields = [];
      if (ids.code) customFields.push({ id: ids.code, field_value: entry.code });
      if (ids.source) customFields.push({ id: ids.source, field_value: fontePer(body.fonte, target) });
      if (ids.link) customFields.push({ id: ids.link, field_value: `${site}/it/guide/leggi/${entry.slug}?via=mail` });
      // Il nome si scrive solo se il contatto non ce l'ha già (non si sovrascrive un nome messo da Luca o da LinkedIn).
      const nome = nomePulito(body.nome);
      const naming = {};
      if (nome.first && !contact.firstName) {
        naming.firstName = nome.first;
        if (nome.last && !contact.lastName) naming.lastName = nome.last;
      }
      if (customFields.length || naming.firstName) {
        const put = await f(`${base}/contacts/${contactId}`, { method: "PUT", headers: ghlHeaders(token), body: JSON.stringify({ ...naming, customFields }) });
        if (!put.ok) {
          console.error("guide-email: custom fields update failed:", put.status);
          return reply(502, { error: "upstream" });
        }
      }
      tags.push("via-email", `guida-${entry.code.toLowerCase()}`, `ruolo-${ruoloPer(entry.code, target)}`);
      if (rif && !have.has(`rif-${rif}`)) tags.push(`rif-${rif}`);
      if (received.length >= 2) tags.push(TAG_2PIU);
      if (received.length >= 3) tags.push(TAG_ALTO);
    }
    // `letto-<CODICE>` come nel lettore col numero: la guida si apre ora (serve a misurare le letture).
    if (!have.has(`letto-${entry.code}`.toLowerCase())) tags.push(`letto-${entry.code}`);

    // 3) prova del consenso (nota) PRIMA del tag: se la nota non si scrive, il consenso non si registra
    if (consenso && !have.has("consenso-email")) {
      const lines = [
        "Consenso email (spunta non preselezionata, obbligatoria per ricevere la guida, variante guide ?via=mail)",
        `Data e ora: ${new Date(now).toISOString()}`,
        `Testo: «${CONSENSO_TESTO}»`,
        `Pagina: ${pagePath(body, req) || "non disponibile"}`,
        `Guida: ${entry.code}`,
        ...(rif ? [`Riferimento link personale: ${rif}`] : []),
      ];
      const nr = await f(`${base}/contacts/${contactId}/notes`, { method: "POST", headers: ghlHeaders(token), body: JSON.stringify({ body: lines.join("\n") }) });
      if (!nr.ok) {
        console.error("guide-email: consent note failed:", nr.status);
        return reply(502, { error: "upstream" });
      }
      tags.push("consenso-email");
    }

    // 4) tag
    if (tags.length) {
      const tg = await f(`${base}/contacts/${contactId}/tags`, { method: "POST", headers: ghlHeaders(token), body: JSON.stringify({ tags }) });
      if (!tg.ok) {
        console.error("guide-email: tags failed:", tg.status);
        return reply(502, { error: "upstream" });
      }
    }

    // 5) tag-trigger: tolto e rimesso, così il workflow parte anche alla seconda guida (non al rientro)
    if (!rientro) {
      const del = await f(`${base}/contacts/${contactId}/tags`, { method: "DELETE", headers: ghlHeaders(token), body: JSON.stringify({ tags: [TRIGGER_TAG] }) }).catch(() => null);
      // se il tag c'era e non si è tolto, rimetterlo non fa ripartire il workflow: meglio un errore che un silenzio
      if (!del?.ok && have.has(TRIGGER_TAG.toLowerCase())) {
        console.error("guide-email: trigger tag delete failed:", del?.status ?? "network");
        return reply(502, { error: "upstream" });
      }
      const tr = await f(`${base}/contacts/${contactId}/tags`, { method: "POST", headers: ghlHeaders(token), body: JSON.stringify({ tags: [TRIGGER_TAG] }) });
      if (!tr.ok) {
        console.error("guide-email: trigger tag failed:", tr.status);
        return reply(502, { error: "upstream" });
      }
    }

    // 6) guide_ricevute per ultimo: da qui in poi un nuovo invio della stessa guida è un rientro
    if (!rientro) {
      const pr = await f(`${base}/contacts/${contactId}`, { method: "PUT", headers: ghlHeaders(token), body: JSON.stringify({ customFields: [{ id: ids.received, field_value: received.join(", ") }] }) });
      if (!pr.ok) {
        console.error("guide-email: guide_ricevute update failed:", pr.status);
        return reply(502, { error: "upstream" });
      }
    }

    // 7) cookie del lettore: se c'è già un cookie per la stessa email i codici si sommano
    const prev = readerSession(readCookie(req.headers.get("cookie"), READER_COOKIE), env);
    const codes = [entry.code, ...(prev && prev.h === emailHash ? prev.c : [])];
    const session = makeReaderToken(emailHash, codes, READER_TTL_MS, env);
    if (!session) return reply(501, { error: "not_configured" });
    return reply(200, { ok: true, slug: entry.slug }, { "Set-Cookie": cookieHeader(session, env) });
  } catch (err) {
    console.error("guide-email error:", err?.message || err);
    return reply(502, { error: "upstream" });
  }
}
