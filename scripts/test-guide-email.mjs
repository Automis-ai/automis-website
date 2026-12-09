// Prove della variante «solo email» (/api/guide-email) con GHL simulato: nessuna chiamata vera, nessuna chiave.
//   npm run test:guide-email     (node --no-warnings scripts/test-guide-email.mjs)
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { handleGuideEmail, _resetForTests, ruoloPer, fontePer, nomePulito } from "../lib/guideEmail.js";
import { handleLeggiPagine, handleLeggiWeb, readerSession, _resetForTests as resetLeggi } from "../lib/guideLeggi.js";
import { hashEmail, hashPhone, READER_COOKIE } from "../lib/guideGate.js";
import { CONSENSO_AVVISO_TESTO, CONSENSO_TESTO, parseVia, withVia } from "../lib/guideEmailTesti.js";

const catalog = JSON.parse(fs.readFileSync(new URL("../data/guide-catalogo.json", import.meta.url), "utf8"));
const g = (code) => catalog.find((x) => x.code === code);
const ENV = { GHL_API_KEY: "ghl-finta", GHL_LOCATION_ID: "loc_finta", GUIDE_GATE_SECRET: "segreto-finto", GUIDE_SITE_URL: "https://automis.ai",
  SUPABASE_URL: "https://progetto-finto.supabase.co", SUPABASE_SERVICE_ROLE_KEY: "service-finta" };
const F = { received: "fld_ricevute", code: "fld_codice", source: "fld_fonte", link: "fld_link" };
const ALL_FIELDS = [
  { id: F.received, fieldKey: "contact.guide_ricevute", name: "Guide ricevute" },
  { id: F.code, fieldKey: "contact.guida_codice", name: "guida_codice" },
  { id: F.source, fieldKey: "contact.guida_fonte", name: "guida_fonte" },
  { id: F.link, fieldKey: "contact.guide_link", name: "guide_link" },
];

// GHL finto con stato: contatti per email, campi, tag, note.
function makeGhl({ fields = ALL_FIELDS, seed = {}, failNote = false, failDelete = false } = {}) {
  const opts = { failNote, failDelete }; // modificabili a metà test (ritentativi)
  const log = [];
  const contacts = new Map(); // email -> { id, tags:Set, customFields:{id:value}, notes:[] }
  let n = 0;
  for (const [email, c] of Object.entries(seed)) contacts.set(email, { id: `c${++n}`, tags: new Set(c.tags || []), customFields: { ...(c.customFields || {}) }, notes: [], firstName: c.firstName, lastName: c.lastName });
  const byId = (id) => [...contacts.values()].find((c) => c.id === id);
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });
  const fetchImpl = async (url, init = {}) => {
    const u = String(url);
    const method = init.method || "GET";
    const body = init.body ? JSON.parse(init.body) : null;
    log.push({ url: u, method, body });
    if (u.includes("/locations/loc_finta/customFields")) return json({ customFields: fields });
    if (u.endsWith("/contacts/upsert")) {
      let c = contacts.get(body.email);
      if (!c) { c = { id: `c${++n}`, tags: new Set(), customFields: {}, notes: [], source: body.source }; contacts.set(body.email, c); }
      return json({ contact: { id: c.id }, new: true });
    }
    let m = u.match(/\/contacts\/(c\d+)$/);
    if (m && method === "GET") { const c = byId(m[1]); return json({ contact: { id: c.id, firstName: c.firstName, lastName: c.lastName, tags: [...c.tags], customFields: Object.entries(c.customFields).map(([id, value]) => ({ id, value })) } }); }
    if (m && method === "PUT") { const c = byId(m[1]); for (const x of body.customFields || []) c.customFields[x.id] = x.field_value; if (body.firstName) c.firstName = body.firstName; if (body.lastName) c.lastName = body.lastName; return json({ ok: true }); }
    m = u.match(/\/contacts\/(c\d+)\/tags$/);
    if (m && method === "DELETE" && opts.failDelete) return json({ error: "x" }, 500);
    if (m) { const c = byId(m[1]); for (const t of body.tags) method === "POST" ? c.tags.add(t) : c.tags.delete(t); return json({ tags: [...c.tags] }); }
    m = u.match(/\/contacts\/(c\d+)\/notes$/);
    if (m) { if (opts.failNote) return json({ error: "x" }, 500); byId(m[1]).notes.push(body.body); return json({ note: { id: "n1" } }); }
    return json({ error: "inatteso" }, 500);
  };
  return { log, contacts, fetchImpl, opts, writes: () => log.filter((l) => l.method !== "GET" && !l.url.endsWith("/contacts/upsert")) }; // l'upsert c'è sempre: qui contano le altre scritture
}

const post = (payload, { ip = "1.2.3.4", cookie, referer } = {}) =>
  new Request("http://localhost/api/guide-email", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip, ...(cookie ? { cookie } : {}), ...(referer ? { referer } : {}) },
    body: JSON.stringify(payload),
  });
const run = (ghl, payload, opts = {}, env = ENV, now = () => Date.parse("2026-12-03T09:30:00Z")) =>
  handleGuideEmail(post(payload, opts), { fetchImpl: ghl.fetchImpl, catalog, env, now }).then(async (r) => ({ status: r.status, body: await r.json(), headers: r.headers }));
const cookieOf = (r) => r.headers.get("set-cookie").split(";")[0].split("=").slice(1).join("=");
const R2 = g("R2");
const base = (extra = {}) => ({ email: "Mario.Rossi@Example.it", code: "R2", consenso: true, fonte: "", ...extra });

test.beforeEach(() => { _resetForTests(); resetLeggi(); });

test("email nuova: contatto, campi, tag (con consenso), trigger, cookie, una nota", async () => {
  const ghl = makeGhl();
  const r = await run(ghl, base());
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { ok: true, slug: R2.slug });
  const c = ghl.contacts.get("mario.rossi@example.it");
  assert.ok(c, "email in minuscolo");
  assert.equal(c.source, "guide-email");
  assert.equal(c.customFields[F.received], "R2");
  assert.equal(c.customFields[F.code], "R2");
  assert.equal(c.customFields[F.source], "WEB");
  assert.equal(c.customFields[F.link], `https://automis.ai/it/guide/leggi/${R2.slug}?via=mail`);
  for (const t of ["via-email", "guida-r2", "ruolo-ceo", "letto-R2", "guida_email_richiesta"]) assert.ok(c.tags.has(t), t);
  assert.ok(c.tags.has("consenso-email"));
  assert.ok(!c.tags.has("guide-2piu") && !c.tags.has("interesse-alto"));
  assert.equal(c.notes.length, 1);
  const sc = r.headers.get("set-cookie");
  assert.match(sc, /^ga_lettore=.*HttpOnly.*SameSite=Lax/);
  assert.match(sc, /Max-Age=2592000/);
});

test("senza spunta: 400 consent_required, nessuna chiamata a GHL e nessun cookie", async () => {
  for (const consenso of [false, undefined, "on", "true"]) {
    const ghl = makeGhl();
    const r = await run(ghl, base({ consenso }));
    assert.equal(r.status, 400, String(consenso));
    assert.deepEqual(r.body, { error: "consent_required" });
    assert.equal(ghl.log.length, 0);
    assert.equal(r.headers.get("set-cookie"), null);
  }
});

test("il trigger è tolto e rimesso (DELETE poi POST), e viene dopo i campi", async () => {
  const ghl = makeGhl();
  await run(ghl, base());
  const w = ghl.writes().map((l) => `${l.method} ${l.url.replace(/.*\/contacts/, "")} ${JSON.stringify(l.body?.tags || "")}`);
  const del = w.findIndex((x) => x.startsWith("DELETE") && x.includes("guida_email_richiesta"));
  const add = w.findIndex((x, i) => i > del && x.startsWith("POST") && x.includes("guida_email_richiesta"));
  const put = w.findIndex((x) => x.startsWith("PUT"));
  assert.ok(put >= 0 && del > put && add > del, w.join("\n"));
});

test("con la spunta: tag consenso-email + nota con data, testo esatto, pagina e guida", async () => {
  const ghl = makeGhl();
  const r = await run(ghl, base({ consenso: true, pagina: "/it/guide/ceo?p=abc123" }));
  assert.equal(r.status, 200);
  const c = ghl.contacts.get("mario.rossi@example.it");
  assert.ok(c.tags.has("consenso-email"));
  assert.equal(c.notes.length, 1);
  assert.match(c.notes[0], /2026-12-03T09:30:00\.000Z/);
  assert.ok(c.notes[0].includes(CONSENSO_TESTO));
  assert.ok(c.notes[0].includes("Pagina: /it/guide/ceo\n"), "pagina senza query: " + c.notes[0]);
  assert.match(c.notes[0], /Guida: R2/);
  assert.equal(CONSENSO_TESTO, "Mi iscrivo e ricevo la guida, più le prossime sull'IA nel mio lavoro. Poche mail, mi cancello con un clic.");
});

test("la pagina della nota si ricava dal Referer se il body non la porta", async () => {
  const ghl = makeGhl();
  await run(ghl, base({ consenso: true }), { referer: "https://automis.ai/it/guide/cfo?via=mail" });
  assert.match(ghl.contacts.get("mario.rossi@example.it").notes[0], /Pagina: \/it\/guide\/cfo\n/);
});

test("consenso non scritto se la nota fallisce: 502 e niente tag consenso", async () => {
  const ghl = makeGhl({ failNote: true });
  const r = await run(ghl, base({ consenso: true }));
  assert.equal(r.status, 502);
  assert.ok(!ghl.contacts.get("mario.rossi@example.it").tags.has("consenso-email"));
  assert.equal(r.headers.get("set-cookie"), null);
});

test("seconda guida: guide_ricevute unito senza doppioni, guida_codice = ultima, guide-2piu, trigger rimesso", async () => {
  const ghl = makeGhl({ seed: { "a@b.it": { tags: ["via-email", "guida_email_richiesta"], customFields: { [F.received]: "r1, S4" } } } });
  const r = await run(ghl, { consenso: true, email: "a@b.it", code: "R2" });
  assert.equal(r.status, 200);
  const c = ghl.contacts.get("a@b.it");
  assert.deepEqual(c.customFields[F.received].split(", ").sort(), ["R1", "R2", "S4"]);
  assert.equal(c.customFields[F.code], "R2");
  assert.ok(c.tags.has("guide-2piu") && c.tags.has("interesse-alto"), "3 guide: entrambi i tag");
  assert.ok(ghl.log.some((l) => l.method === "DELETE" && l.body.tags[0] === "guida_email_richiesta"));
});

test("soglie: 1 guida nessun tag, 2 guide-2piu, 3 anche interesse-alto", async () => {
  const one = makeGhl();
  await run(one, { consenso: true, email: "x@y.it", code: "R2" });
  assert.ok(![...one.contacts.get("x@y.it").tags].some((t) => t === "guide-2piu" || t === "interesse-alto"));
  const two = makeGhl({ seed: { "x@y.it": { customFields: { [F.received]: "R1" } } } });
  await run(two, { consenso: true, email: "x@y.it", code: "R2" });
  const t2 = two.contacts.get("x@y.it").tags;
  assert.ok(t2.has("guide-2piu") && !t2.has("interesse-alto"));
  const three = makeGhl({ seed: { "x@y.it": { customFields: { [F.received]: "R1 S4" } } } });
  await run(three, { consenso: true, email: "x@y.it", code: "R2" });
  const t3 = three.contacts.get("x@y.it").tags;
  assert.ok(t3.has("guide-2piu") && t3.has("interesse-alto"));
});

test("rientro (codice già in guide_ricevute): niente trigger, niente campi, solo cookie; la guida si apre", async () => {
  const ghl = makeGhl({ seed: { "a@b.it": { tags: ["via-email", "letto-R2", "consenso-email"], customFields: { [F.received]: "R2" } } } });
  const r = await run(ghl, { consenso: true, email: "a@b.it", code: "R2" });
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { ok: true, slug: R2.slug });
  assert.ok(r.headers.get("set-cookie"));
  assert.equal(ghl.writes().length, 0, "nessuna scrittura oltre all'upsert: tutto già presente");
  assert.ok(!ghl.log.some((l) => JSON.stringify(l.body || "").includes("guida_email_richiesta")));
});

test("rientro con spunta e consenso non ancora presente: nota + tag consenso, ma ancora niente trigger", async () => {
  const ghl = makeGhl({ seed: { "a@b.it": { tags: ["letto-R2"], customFields: { [F.received]: "R2" } } } });
  const r = await run(ghl, { email: "a@b.it", code: "R2", consenso: true });
  assert.equal(r.status, 200);
  const c = ghl.contacts.get("a@b.it");
  assert.equal(c.notes.length, 1);
  assert.ok(c.tags.has("consenso-email"));
  assert.ok(!c.tags.has("guida_email_richiesta"));
  assert.ok(!ghl.log.some((l) => l.method === "PUT"));
});

test("rientro con spunta ma consenso già registrato: nessuna seconda nota", async () => {
  const ghl = makeGhl({ seed: { "a@b.it": { tags: ["letto-R2", "consenso-email"], customFields: { [F.received]: "R2" } } } });
  await run(ghl, { email: "a@b.it", code: "R2", consenso: true });
  assert.equal(ghl.contacts.get("a@b.it").notes.length, 0);
  assert.equal(ghl.writes().length, 0);
});

test("honeypot: finto ok, nessuna chiamata a GHL, nessun cookie", async () => {
  const ghl = makeGhl();
  const r = await run(ghl, base({ company: "Spam srl" }));
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
  assert.equal(ghl.log.length, 0);
  assert.equal(r.headers.get("set-cookie"), null);
});

test("freno per IP (6 in 10 minuti) e per email (4)", async () => {
  const a = makeGhl();
  for (let i = 0; i < 6; i++) assert.equal((await run(a, { consenso: true, email: `p${i}@x.it`, code: "R2" }, { ip: "9.9.9.9" })).status, 200);
  assert.equal((await run(a, { consenso: true, email: "p7@x.it", code: "R2" }, { ip: "9.9.9.9" })).status, 429);
  assert.equal((await run(a, { consenso: true, email: "p8@x.it", code: "R2" }, { ip: "8.8.8.8" })).status, 200, "altro IP passa");
  _resetForTests();
  const b = makeGhl();
  for (let i = 0; i < 4; i++) assert.equal((await run(b, { consenso: true, email: "stessa@x.it", code: "R2" }, { ip: `7.7.7.${i}` })).status, 200);
  assert.equal((await run(b, { consenso: true, email: "stessa@x.it", code: "R2" }, { ip: "7.7.7.9" })).status, 429);
});

test("email non valida: 400 invalid_email, nessuna chiamata a GHL", async () => {
  for (const email of ["", "mario", "mario@", "a@b", "a b@c.it", "x".repeat(260) + "@a.it", 5]) {
    const ghl = makeGhl();
    const r = await run(ghl, { consenso: true, email, code: "R2" });
    assert.equal(r.status, 400, String(email));
    assert.equal(r.body.error, "invalid_email");
    assert.equal(ghl.log.length, 0);
  }
});

test("guida inesistente o non pubblica: 400 invalid_guide, nessuna chiamata", async () => {
  for (const payload of [{ code: "Z99" }, { slug: "non-esiste" }, { code: "M1" }, { slug: g("M1").slug }, {}, { code: "<x>" }]) {
    const ghl = makeGhl();
    const r = await run(ghl, { email: "a@b.it", consenso: true, ...payload });
    assert.equal(r.status, 400, JSON.stringify(payload));
    assert.equal(r.body.error, "invalid_guide");
    assert.equal(ghl.log.length, 0);
  }
});

test("la guida si può indicare anche con lo slug", async () => {
  const ghl = makeGhl();
  const r = await run(ghl, { consenso: true, email: "a@b.it", slug: R2.slug });
  assert.equal(r.status, 200);
  assert.equal(ghl.contacts.get("a@b.it").customFields[F.received], "R2");
});

test("campo mancante (guida_fonte, guide_link): prosegue; manca guide_ricevute: 501", async () => {
  const some = makeGhl({ fields: ALL_FIELDS.filter((f) => /guide_ricevute|guida_codice/.test(f.fieldKey)) });
  const r = await run(some, base());
  assert.equal(r.status, 200);
  const c = some.contacts.get("mario.rossi@example.it");
  assert.equal(c.customFields[F.received], "R2");
  assert.equal(c.customFields[F.source], undefined);
  assert.equal(c.customFields[F.link], undefined);
  _resetForTests();
  const none = makeGhl({ fields: ALL_FIELDS.filter((f) => !f.fieldKey.endsWith("guide_ricevute")) });
  const r2 = await run(none, base());
  assert.equal(r2.status, 501);
  assert.equal(none.log.filter((l) => l.method !== "GET").length, 0);
});

test("senza chiavi: 501", async () => {
  const r = await run(makeGhl(), base(), {}, { ...ENV, GHL_API_KEY: "" , GUIDE_GATE_SECRET: "" });
  assert.equal(r.status, 501);
});

test("GHL in errore (upsert): 502, nessun cookie", async () => {
  const bad = async (url, init = {}) => String(url).includes("/customFields")
    ? new Response(JSON.stringify({ customFields: ALL_FIELDS }), { status: 200 })
    : new Response("{}", { status: 500 });
  const r = await handleGuideEmail(post(base()), { fetchImpl: bad, catalog, env: ENV });
  assert.equal(r.status, 502);
  assert.equal(r.headers.get("set-cookie"), null);
});

test("ruolo e fonte", () => {
  assert.equal(ruoloPer("R2", ""), "ceo");
  assert.equal(ruoloPer("R1", ""), "cfo");
  assert.equal(ruoloPer("S4", ""), "studi");
  assert.equal(ruoloPer("S1", ""), "studi");
  assert.equal(ruoloPer("A1", "cfo"), "cfo", "dal target della pagina");
  assert.equal(ruoloPer("A1", ""), "altro");
  assert.equal(ruoloPer("A1", "sconosciuto"), "altro");
  assert.equal(fontePer("", "cfo"), "LO");
  assert.equal(fontePer("lo", ""), "LO");
  assert.equal(fontePer("ig", ""), "IG");
  assert.equal(fontePer("", ""), "WEB");
  assert.equal(fontePer("LI", ""), "WEB");
});

test("tag ruolo e fonte nei campi, dalla pagina breve", async () => {
  const ghl = makeGhl();
  await run(ghl, { consenso: true, email: "a@b.it", code: "A1", target: "cfo", fonte: "LO" });
  const c = ghl.contacts.get("a@b.it");
  assert.ok(c.tags.has("ruolo-cfo") && c.tags.has("guida-a1"));
  assert.equal(c.customFields[F.source], "LO");
  const g2 = makeGhl();
  await run(g2, { consenso: true, email: "a@b.it", code: "A1", fonte: "IG" });
  assert.equal(g2.contacts.get("a@b.it").customFields[F.source], "IG");
  assert.ok(g2.contacts.get("a@b.it").tags.has("ruolo-altro"));
});

// ---- cookie e lettore -------------------------------------------------------------------------------

test("hash email diverso dall'hash telefono, anche con lo stesso testo", () => {
  assert.notEqual(hashEmail("+393331112233", ENV), hashPhone("+393331112233", ENV));
  assert.notEqual(hashEmail("a@b.it", ENV), hashPhone("a@b.it", ENV));
  assert.equal(hashEmail("A@B.it", ENV), hashEmail("a@b.it", ENV), "stessa email, maiuscole o no");
  assert.equal(hashEmail("a@b.it", {}), null, "senza chiave niente hash");
});

test("cookie valido per il lettore: readerSession, pagine e guida web accettano l'hash dell'email; nel cookie niente email", async () => {
  const ghl = makeGhl();
  const r = await run(ghl, base());
  const token = cookieOf(r);
  const payload = Buffer.from(token.split(".")[0], "base64url").toString();
  assert.ok(!payload.includes("rossi") && !payload.includes("example"), payload);
  assert.deepEqual(readerSession(token, ENV), { h: hashEmail("mario.rossi@example.it", ENV), c: ["R2"] });
  const pages = await handleLeggiPagine(
    new Request("http://localhost/api/guide-leggi-pagine", { method: "POST", headers: { "Content-Type": "application/json", cookie: `${READER_COOKIE}=${token}` }, body: JSON.stringify({ slug: R2.slug, from: 1, to: 2 }) }),
    { fetchImpl: async (u, i) => String(u).endsWith("/manifest.json") ? new Response(JSON.stringify({ pagine: 10, larghezza: 1240, altezza: 1754 })) : new Response(JSON.stringify([{ path: "pagine/R2/001.webp", signedURL: "/a?t=1" }, { path: "pagine/R2/002.webp", signedURL: "/b?t=1" }])), catalog, env: ENV },
  );
  assert.equal(pages.status, 200);
  // una guida non richiesta resta chiusa (403/401)
  const other = await handleLeggiPagine(
    new Request("http://localhost/x", { method: "POST", headers: { "Content-Type": "application/json", cookie: `${READER_COOKIE}=${token}` }, body: JSON.stringify({ slug: g("R1").slug, from: 1, to: 1 }) }),
    { fetchImpl: async () => new Response("{}"), catalog, env: ENV },
  );
  assert.equal(other.status, 401);
  const web = await handleLeggiWeb(new Request(`http://localhost/api/guide-leggi-web?slug=${g("R1").slug}`, { headers: { cookie: `${READER_COOKIE}=${token}` } }), { fetchImpl: async () => new Response("{}"), catalog, env: ENV });
  assert.equal(web.status, 403);
});

test("seconda guida con lo stesso cookie (stessa email): i codici si sommano; altra email: si riparte", async () => {
  const ghl = makeGhl();
  const first = await run(ghl, base());
  const t1 = cookieOf(first);
  const second = await run(ghl, base({ code: "R1" }), { cookie: `${READER_COOKIE}=${t1}` });
  assert.deepEqual(readerSession(cookieOf(second), ENV).c, ["R1", "R2"]);
  const other = await run(ghl, { consenso: true, email: "altra@x.it", code: "S4" }, { cookie: `${READER_COOKIE}=${t1}` });
  assert.deepEqual(readerSession(cookieOf(other), ENV).c, ["S4"]);
});

// ---- helper della variante --------------------------------------------------------------------------

test("parseVia e withVia", () => {
  assert.equal(parseVia("mail"), "mail");
  assert.equal(parseVia("MAIL"), "mail");
  assert.equal(parseVia("email"), "mail");
  assert.equal(parseVia(["mail", "x"]), "mail");
  for (const v of [undefined, "", "wa", "mail2", "<x>"]) assert.equal(parseVia(v), "");
  assert.equal(withVia("/it/guide", "mail"), "/it/guide?via=mail");
  assert.equal(withVia("/it/guide?g=R1", "mail"), "/it/guide?g=R1&via=mail");
  assert.equal(withVia("/it/guide#x", "mail"), "/it/guide?via=mail#x");
  assert.equal(withVia("/it/guide", ""), "/it/guide", "senza via nulla cambia");
});

test("errore a metà (nota) e ritentativo: non è un rientro, tag e trigger si rifanno, guide_ricevute scritto per ultimo", async () => {
  const ghl = makeGhl({ failNote: true });
  const r1 = await run(ghl, base({ consenso: true }));
  assert.equal(r1.status, 502);
  const c = ghl.contacts.get("mario.rossi@example.it");
  assert.equal(c.customFields[F.received], undefined, "guide_ricevute non scritto se un passo fallisce");
  assert.ok(!c.tags.has("guida_email_richiesta"));
  ghl.opts.failNote = false;
  const r2 = await run(ghl, base({ consenso: true }));
  assert.equal(r2.status, 200);
  assert.ok(c.tags.has("guida_email_richiesta"), "il trigger parte al ritentativo");
  assert.ok(c.tags.has("via-email") && c.tags.has("guida-r2") && c.tags.has("consenso-email"));
  assert.equal(c.customFields[F.received], "R2");
  const ultima = ghl.writes().at(-1);
  assert.equal(ultima.method, "PUT", "l'ultima scrittura è guide_ricevute");
  assert.deepEqual(ultima.body.customFields.map((x) => x.id), [F.received]);
});

test("DELETE del trigger fallito: 502 se il tag c'era (il workflow non ripartirebbe), ok se non c'era", async () => {
  const ghl = makeGhl({ failDelete: true, seed: { "a@b.it": { tags: ["guida_email_richiesta"], customFields: { [F.received]: "R2" } } } });
  const r = await run(ghl, { consenso: true, email: "a@b.it", code: "R1" });
  assert.equal(r.status, 502);
  assert.equal(ghl.contacts.get("a@b.it").customFields[F.received], "R2", "guide_ricevute invariato: il ritentativo rifà tutto");
  const nuovo = makeGhl({ failDelete: true });
  const r2 = await run(nuovo, { consenso: true, email: "c@d.it", code: "R1" });
  assert.equal(r2.status, 200);
  assert.ok(nuovo.contacts.get("c@d.it").tags.has("guida_email_richiesta"));
});

test("nome: si scrive solo se il contatto non lo ha; spazzatura scartata; senza nome si va avanti", async () => {
  const ghl = makeGhl({ seed: { "noto@x.it": { firstName: "Giuseppe", lastName: "Verdi" } } });
  assert.equal((await run(ghl, base({ email: "nuovo@x.it", nome: "  mario   rossi " }))).status, 200);
  assert.equal(ghl.contacts.get("nuovo@x.it").firstName, "Mario");
  assert.equal(ghl.contacts.get("nuovo@x.it").lastName, "Rossi");
  assert.equal((await run(ghl, base({ email: "noto@x.it", nome: "Peppe" }))).status, 200);
  assert.equal(ghl.contacts.get("noto@x.it").firstName, "Giuseppe", "nome esistente non sovrascritto");
  assert.equal((await run(ghl, base({ email: "senza@x.it" }))).status, 200, "senza nome (pagina vecchia in cache) passa");
  assert.equal(ghl.contacts.get("senza@x.it").firstName, undefined);
  const junk = await run(ghl, base({ email: "junk@x.it", nome: "asd123" }));
  assert.equal(junk.status, 400);
  assert.equal(junk.body.error, "invalid_name");
  assert.ok(!ghl.contacts.has("junk@x.it"), "nome scartato: nessuna scrittura");
  assert.deepEqual(nomePulito("asd123"), { first: "", last: "" });
  assert.deepEqual(nomePulito("http://x.it"), { first: "", last: "" });
  assert.deepEqual(nomePulito("ANNA MARIA"), { first: "Anna", last: "Maria" });
  assert.deepEqual(nomePulito("D'Angelo"), { first: "D'Angelo", last: "" });
  assert.deepEqual(nomePulito("niccolò"), { first: "Niccolò", last: "" });
  assert.deepEqual(nomePulito(7), { first: "", last: "" });
  for (const junk of ["www.sito.it", "mario.rossi", "...", "--", "'", "\u200b", "  "]) assert.equal(nomePulito(junk).first, "", JSON.stringify(junk));
  assert.deepEqual(nomePulito("JOSÉ María"), { first: "José", last: "María" });
  assert.deepEqual(nomePulito("jean-luc"), { first: "Jean-Luc", last: "" });
  assert.deepEqual(nomePulito("Dr. Bianchi"), { first: "Dr.", last: "Bianchi" });
  assert.deepEqual(nomePulito("McDonald"), { first: "McDonald", last: "" });
});

// ---- «Avvisami»: guida non ancora uscita, variante ?via=mail ----
const SOON = catalog.find((x) => !x.pronta);
const avv = (extra = {}) => base({ code: SOON.code, slug: SOON.slug, avvisami: true, nome: "Piero", ...extra });

test("avvisami su guida non uscita: solo nota + tag avvisa-*, niente trigger, niente guide_ricevute, niente cookie", async () => {
  const ghl = makeGhl();
  const r = await run(ghl, avv());
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { ok: true, avvisato: true });
  assert.equal(r.headers.get("set-cookie"), null);
  const c = ghl.contacts.get("mario.rossi@example.it");
  assert.deepEqual([...c.tags].sort(), ["avvisa-email", `avvisa-${SOON.code.toLowerCase()}`, "consenso-email"].sort());
  assert.ok(!c.tags.has("via-email") && !c.tags.has("guida_email_richiesta"));
  assert.equal(c.notes.length, 1);
  assert.ok(c.notes[0].includes(CONSENSO_AVVISO_TESTO) && c.notes[0].includes(`Guida: ${SOON.code}`));
  assert.equal(c.firstName, "Piero");
  assert.deepEqual(c.customFields, {}); // nessun campo guida scritto
  assert.ok(!ghl.writes().some((l) => String(l.url).includes("/tags") && l.method === "DELETE"));
});

test("avvisami: stessa guida due volte non rifà la nota né i tag", async () => {
  const ghl = makeGhl();
  await run(ghl, avv());
  await run(ghl, avv());
  assert.equal(ghl.contacts.get("mario.rossi@example.it").notes.length, 1);
});

test("avvisami senza spunta: 400 consent_required e nessuna chiamata a GHL", async () => {
  const ghl = makeGhl();
  const r = await run(ghl, avv({ consenso: false }));
  assert.equal(r.status, 400);
  assert.deepEqual(r.body, { error: "consent_required" });
  assert.equal(ghl.log.length, 0);
});

test("avvisami su una guida già uscita, o guida non uscita senza avvisami: 400 invalid_guide", async () => {
  for (const payload of [avv({ code: "R2", slug: R2.slug }), base({ code: SOON.code, slug: SOON.slug })]) {
    const ghl = makeGhl();
    const r = await run(ghl, payload);
    assert.equal(r.status, 400);
    assert.deepEqual(r.body, { error: "invalid_guide" });
    assert.equal(ghl.log.length, 0);
  }
});

test("avvisami: la nota che non si scrive dà 502 e nessun tag", async () => {
  const ghl = makeGhl({ failNote: true });
  const r = await run(ghl, avv());
  assert.equal(r.status, 502);
  assert.equal(ghl.contacts.get("mario.rossi@example.it").tags.size, 0);
});

test("avvisami: il campo trappola risponde ok senza toccare GHL", async () => {
  const ghl = makeGhl();
  const r = await run(ghl, avv({ company: "bot" }));
  assert.deepEqual(r.body, { ok: true, avvisato: true });
  assert.equal(ghl.log.length, 0);
});

// ---- Codice personale (?p=) ----
test("rif valido: tag rif-<codice> e riga nella nota; non valido: ignorato", async () => {
  const ghl = makeGhl();
  await run(ghl, base({ rif: "jf2284" }));
  const c = ghl.contacts.get("mario.rossi@example.it");
  assert.ok(c.tags.has("rif-jf2284"));
  assert.ok(c.notes[0].includes("Riferimento link personale: jf2284"));
  for (const bad of ["JF22", "jf2284x", "jf22l4", "<script>", 123]) {
    _resetForTests(); // il freno per email scatta alla quinta richiesta con lo stesso indirizzo
    const g2 = makeGhl();
    await run(g2, base({ rif: bad }));
    assert.ok(![...g2.contacts.get("mario.rossi@example.it").tags].some((t) => t.startsWith("rif-")), String(bad));
  }
});

test("rif senza codice: nessun tag rif; avvisami con rif: tag e nota", async () => {
  const ghl = makeGhl();
  await run(ghl, base());
  assert.ok(![...ghl.contacts.get("mario.rossi@example.it").tags].some((t) => t.startsWith("rif-")));
  const g2 = makeGhl();
  await run(g2, avv({ rif: "pjnbd6" }));
  const c = g2.contacts.get("mario.rossi@example.it");
  assert.ok(c.tags.has("rif-pjnbd6") && c.notes[0].includes("Riferimento link personale: pjnbd6"));
});
