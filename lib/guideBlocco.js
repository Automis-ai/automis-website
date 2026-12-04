// Persone bloccate dal lettore delle guide. GUIDE_BLOCCATI = telefoni ed email separati da virgola
// (variabile su Vercel: i dati non stanno nel repo). Chi viene riconosciuto riceve il cookie `ga_no`,
// che blocca quel browser anche con un altro numero o un'altra email. Voluto: `ga_no` resta valido un anno
// anche se la persona viene tolta dalla lista (per riaprire va cancellato il cookie in quel browser).
import { hashEmail, hashPhone } from "./guideGate.js";
import { normalizePhone } from "./guidePhone.js";

export const BLOCK_COOKIE = "ga_no";
export const BLOCK_SET_COOKIE = `${BLOCK_COOKIE}=1; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure`;

export function hashBloccato(hash, env = process.env) {
  if (!hash) return false;
  return String(env.GUIDE_BLOCCATI || "")
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean)
    .some((v) => {
      if (v.includes("@")) return hashEmail(v, env) === hash;
      const phone = normalizePhone(v);
      return Boolean(phone) && hashPhone(phone, env) === hash;
    });
}

export const marchiato = (req) => /(?:^|;)\s*ga_no=1(?:;|$)/.test(req.headers.get("cookie") || "");

// L'IP finisce nei log di Vercel: serve per la regola sul firewall.
export function annotaBlocco(dove, ip) {
  console.warn(`guide-blocco: tentativo fermato (${dove}) ip=${ip}`);
}
