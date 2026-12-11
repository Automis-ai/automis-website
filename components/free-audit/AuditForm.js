"use client";
import { useState } from "react";
import Link from "next/link";
import { FA } from "./copy";
import { pushEvent } from "@/lib/analytics";

const PRIVACY = { en: "/privacy-policy", it: "/it/privacy-policy", pt: "/pt/privacy-policy" };
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
// Stessa regola del server (app/api/free-audit/route.js): link Maps o sito con TLD di sole lettere, niente IP, porte, user@host.
const MAPS_RE = /^(https?:\/\/)?([\w-]+\.)*(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|g\.page|share\.google)(\/|\?|#|$)/i;
const SITE_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([/?#]\S*)?$/i;

/*
  Form dell'audit: sempre link, nome ed email (11/12: il nome non si chiede più dopo).
  `compact` = impaginazione stretta del box in home, stessi tre campi.
  onSent({ site, email, name, readyBy, id, key }) parte quando la richiesta è registrata.
*/
export default function AuditForm({ locale, compact = false, from = "audit", onSent, idPrefix = "fa" }) {
  const t = FA[locale].form;
  const [v, setV] = useState({ site: "", name: "", email: "", hp: "", consent: false });
  const [err, setErr] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const site = v.site.trim();
    const email = v.email.trim();
    const name = v.name.trim();
    if (site.length > 500 || (!MAPS_RE.test(site) && !SITE_RE.test(site))) return setErr({ f: "site", m: t.errSite });
    if (name.length < 2) return setErr({ f: "name", m: t.errName });
    if (!EMAIL_RE.test(email)) return setErr({ f: "email", m: t.errEmail });
    if (!v.consent) return setErr({ f: "consent", m: t.errConsent });
    setErr(null);
    setBusy(true);
    try {
      const r = await fetch("/api/free-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "request", site, name, email, locale, from, consent: v.consent, hp: v.hp }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) {
        const f = ["site", "email", "consent"].includes(d.error) ? d.error : null;
        const m = f === "site" ? t.errSite : f === "email" ? t.errEmail : f === "consent" ? t.errConsent : d.error === "rate" ? t.errRate : d.error === "closed" ? t.errClosed : t.errGeneric;
        setErr({ f, m });
        setBusy(false);
        return;
      }
      pushEvent("free_audit_requested", { locale, from });
      onSent?.({ site, email, name, readyBy: d.readyBy || null, id: d.id || null, key: d.key || null });
    } catch {
      setErr({ f: null, m: t.errGeneric });
      setBusy(false);
    }
  }

  const field = (k, type, label, ph, extra = {}) => (
    <label className={`fa-field fa-field--${k}${err?.f === k ? " is-bad" : ""}`} htmlFor={`${idPrefix}-${k}`}>
      <span>{label}</span>
      <input id={`${idPrefix}-${k}`} type={type} value={v[k]} onChange={set(k)} placeholder={ph} aria-invalid={err?.f === k} {...extra} />
    </label>
  );

  return (
    <form className={`fa-form${compact ? " fa-form--compact" : ""}`} onSubmit={submit} noValidate>
      <div className="fa-form__row">
        {field("site", "text", t.site, t.sitePh, { autoComplete: "url", inputMode: "url", autoCapitalize: "none", spellCheck: false })}
        {field("name", "text", t.name, t.namePh, { autoComplete: "given-name" })}
        {field("email", "email", t.email, t.emailPh, { autoComplete: "email" })}
      </div>
      <label className={`fa-consent${err?.f === "consent" ? " is-bad" : ""}`} htmlFor={`${idPrefix}-consent`}>
        <input id={`${idPrefix}-consent`} type="checkbox" checked={v.consent} onChange={(e) => setV((s) => ({ ...s, consent: e.target.checked }))} />
        <span>{t.consent}</span>
      </label>
      {/* dopo la spunta nel markup (box in home e telefono); su desktop la griglia lo rimette sulla riga dei campi */}
      <button className="hv3-btn hv3-btn--p fa-form__go" type="submit" disabled={busy}>
        {busy ? t.sending : compact ? FA[locale].home.submit : t.submit}
      </button>
      {/* campo esca per i bot: invisibile e fuori dal tab */}
      <input className="fa-hp" type="text" name="fa_hp_note" tabIndex={-1} autoComplete="off" value={v.hp} onChange={set("hp")} aria-hidden="true" />
      {err ? (
        <p className="fa-form__err" role="alert">
          {err.m}
        </p>
      ) : null}
      <p className="fa-form__fine">
        {t.fine}{" "}
        <Link href={PRIVACY[locale]}>{t.privacy}</Link>
      </p>
    </form>
  );
}
