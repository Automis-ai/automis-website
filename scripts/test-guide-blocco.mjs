// node scripts/test-guide-blocco.mjs — blocco del lettore, senza rete (numeri finti).
import assert from "node:assert/strict";
import { handleLeggiAccesso, handleLeggiPagine, handleLeggiWeb, readerSession } from "../lib/guideLeggi.js";
import { handleGuideEmail } from "../lib/guideEmail.js";
import { handleVisita } from "../lib/guideVisita.js";
import { hashPhone, makeReaderToken, READER_COOKIE } from "../lib/guideGate.js";

const env = { GUIDE_GATE_SECRET: "x".repeat(32), GHL_API_KEY: "k", GHL_LOCATION_ID: "l", GUIDE_BLOCCATI: "+39 333 000 0001, no@example.com" };
const catalog = [{ code: "R1", slug: "cfo", pronta: true }];
let calls = 0;
const fetchImpl = async () => { calls++; throw new Error("rete"); };
const deps = { env, catalog, fetchImpl };
const post = (body, cookie = "") => new Request("https://x/api", { method: "POST", headers: { cookie, "x-forwarded-for": `1.1.1.${calls}` }, body: JSON.stringify(body) });
const token = (p) => `${READER_COOKIE}=${makeReaderToken(hashPhone(p, env), ["R1"], 60000, env)}`;
console.warn = () => {};
console.error = () => {};

let r = await handleLeggiAccesso(post({ phone: "3330000001", slug: "cfo" }), deps);
assert.deepEqual(await r.json(), { ok: true, found: false });
assert.match(r.headers.get("set-cookie"), /^ga_no=1/);
assert.equal(readerSession(token("+393330000001").split("=")[1], env), null);
assert.ok(readerSession(token("+393330000002").split("=")[1], env));
r = await handleLeggiAccesso(post({ phone: "3330000002", slug: "cfo" }, "ga_no=1"), deps);
assert.deepEqual(await r.json(), { ok: true, found: false });
r = await handleLeggiWeb(new Request("https://x/api?slug=cfo", { headers: { cookie: token("+393330000001") } }), deps);
assert.equal(r.status, 401);
assert.match(r.headers.get("set-cookie"), /^ga_no=1/);
r = await handleLeggiPagine(post({ slug: "cfo" }, token("+393330000001")), deps);
assert.equal(r.status, 401);
r = await handleGuideEmail(post({ email: "NO@example.com", slug: "cfo", consenso: true }), deps);
assert.equal(r.status, 502);
r = await handleGuideEmail(post({ email: "altra@example.com", slug: "cfo", consenso: true }, token("+393330000001")), deps);
assert.match(r.headers.get("set-cookie"), /^ga_no=1/);
// Cookie del numero bloccato + un altro numero, senza ancora `ga_no`
r = await handleLeggiAccesso(post({ phone: "3330000002", slug: "cfo" }, token("+393330000001")), deps);
assert.deepEqual(await r.json(), { ok: true, found: false });
assert.match(r.headers.get("set-cookie"), /^ga_no=1/);
r = await handleLeggiPagine(post({ slug: "cfo" }, token("+393330000001")), deps);
assert.match(r.headers.get("set-cookie"), /^ga_no=1/);
// Beacon delle visite: la stessa richiesta valida parte senza `ga_no` e non parte con `ga_no`
let beacon = 0;
const visita = (cookie) => handleVisita(
  new Request("https://automis.ai/api/guide-visita", { method: "POST", headers: { cookie, "user-agent": "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/130 Safari/537.36", host: "automis.ai", origin: "https://automis.ai" }, body: JSON.stringify({ rif: "k7x2mn", consenso_v: "la1" }) }),
  { env: { LINK_APERTO_URL: "https://x/l", LINK_APERTO_SECRET: "s" }, fetchImpl: async () => { beacon++; return new Response("{}"); } },
);
await visita("");
assert.equal(beacon, 1);
await visita("ga_no=1");
assert.equal(beacon, 1);
assert.equal(calls, 0, "un bloccato non arriva mai a GHL o Supabase");
console.log("blocco lettore: OK");
