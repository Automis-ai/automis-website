"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import "./emailform.css";
import { pushEvent } from "@/lib/analytics";
import { CONSENSO_AVVISO_TESTO, CONSENSO_TESTO, CONTATTO_EMAIL, VIA_MAIL } from "@/lib/guideEmailTesti";

const ERR = {
  nome: "Scrivi il tuo nome (solo lettere).",
  invalid: "Controlla l'email, sembra incompleta.",
  many: "Troppi tentativi, riprova tra qualche minuto.",
  consenso: "Per aprire la guida serve la spunta qui sopra.",
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Variante ?via=mail: al posto del pulsante WhatsApp, solo l'email. La guida si apre subito (cookie del lettore messo dal server)
// e il contatto entra in GHL. La spunta è obbligatoria (deciso da Luca il 04/12). Nell'analytics non va mai l'email.
export default function EmailForm({ guida, source = "", rif = "", target = "", avvisami = false, heading = avvisami ? "Avvisami quando esce" : "Leggi la guida adesso" }) {
  const uid = useId();
  const router = useRouter();
  const [state, setState] = useState({ busy: false, error: "" });
  const [avvisato, setAvvisato] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nome = String(f.get("nome") || "").trim();
    const email = String(f.get("email") || "").trim();
    if (!nome) {
      setState({ busy: false, error: "nome" });
      return;
    }
    if (!EMAIL_RE.test(email) || email.length > 254) {
      setState({ busy: false, error: "invalid" });
      return;
    }
    const consenso = f.get("consenso") === "on";
    if (!consenso) {
      setState({ busy: false, error: "consenso" });
      return;
    }
    setState({ busy: true, error: "" });
    try {
      const res = await fetch("/api/guide-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          email,
          code: guida.code,
          slug: guida.slug,
          consenso,
          ...(avvisami ? { avvisami: true } : {}),
          fonte: source,
          target,
          rif,
          pagina: typeof location !== "undefined" ? location.pathname : "",
          company: f.get("company"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (avvisami && res.ok && data.ok && data.avvisato) {
        pushEvent("guide_email_avviso", { guide_code: guida.code, guide_consenso: "si" });
        setAvvisato(true);
        return;
      }
      if (res.ok && data.ok && data.slug) {
        pushEvent("guide_email_open", { guide_code: guida.code, guide_consenso: "si" });
        router.push(`/it/guide/leggi/${encodeURIComponent(data.slug)}?via=${VIA_MAIL}`);
        return; // resta «busy» fino al cambio pagina
      }
      setState({ busy: false, error: res.status === 400 && data.error === "invalid_email" ? "invalid" : res.status === 400 && data.error === "invalid_name" ? "nome" : res.status === 400 && data.error === "consent_required" ? "consenso" : res.status === 429 ? "many" : "fail" });
    } catch {
      setState({ busy: false, error: "fail" });
    }
  }

  const { busy, error } = state;
  if (avvisato) return <p className="ef-ok" role="status">Fatto. Ti scrivo appena la guida esce.</p>;
  return (
    <form className="ef" onSubmit={onSubmit} noValidate aria-labelledby={`${uid}-t`}>
      <div className="ef-t" id={`${uid}-t`}>{heading}</div>
      <input
        id={`${uid}-n`}
        className="ef-in"
        name="nome"
        type="text"
        autoComplete="given-name"
        autoCapitalize="words"
        placeholder="Il tuo nome"
        aria-label="Il tuo nome"
        aria-invalid={error === "nome" ? "true" : undefined}
        maxLength={60}
        required
      />
      <input
        id={`${uid}-e`}
        className="ef-in"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="La tua email"
        aria-label="La tua email"
        aria-invalid={error === "invalid" ? "true" : undefined}
        maxLength={254}
        required
      />
      <label className="ef-ck">
        <input type="checkbox" name="consenso" required aria-invalid={error === "consenso" ? "true" : undefined} />
        <span>{avvisami ? CONSENSO_AVVISO_TESTO : CONSENSO_TESTO}</span>
      </label>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="ef-trap" />
      <button type="submit" className="btn gold" disabled={busy}>{busy ? (avvisami ? "Salvo…" : "Apro…") : avvisami ? "Avvisami" : "Apri la guida"}</button>
      <div aria-live="polite">
        {error === "nome" ? <p className="ef-err" role="alert">{ERR.nome}</p> : null}
        {error === "invalid" ? <p className="ef-err" role="alert">{ERR.invalid}</p> : null}
        {error === "consenso" ? <p className="ef-err" role="alert">{ERR.consenso}</p> : null}
        {error === "many" ? <p className="ef-err" role="alert">{ERR.many}</p> : null}
        {error === "fail" ? (
          <p className="ef-err" role="alert">
            Qualcosa non è andato. Riprova, oppure{" "}
            <a href={`mailto:${CONTATTO_EMAIL}`}>scrivimi a {CONTATTO_EMAIL}</a>.
          </p>
        ) : null}
      </div>
      <p className="ef-note">
        {avvisami ? "Ti scrivo solo quando la guida esce." : "La guida si apre subito e ti arriva anche per email."} <a href="/it/privacy-policy#email-guide">Informativa privacy</a>
      </p>
    </form>
  );
}
