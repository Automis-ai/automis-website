"use client";

// Modulo di avvio cliente. Le domande stanno in lib/avvioQuestions.js; ogni scelta
// parte gia' impostata sull'opzione consigliata (quella provata in demo), cosi' il
// cliente cambia solo quello che non gli torna. Bozza salvata nel browser a ogni
// modifica: si puo' chiudere e riprendere, anche a piu' mani.
import { useEffect, useMemo, useState } from "react";
import "@/components/site/design-system.css";
import s from "./OnboardingForm.module.css";
import { SECTIONS } from "@/lib/avvioQuestions";

const STORAGE_KEY = "automis-avvio-v1";

function initialAnswers() {
  const a = {};
  for (const sec of SECTIONS) {
    for (const q of sec.questions) {
      if (q.type === "multi") a[q.id] = q.options.filter((o) => o.default).map((o) => o.value);
      else if (q.type === "single") a[q.id] = q.options.find((o) => o.default)?.value ?? "";
      else a[q.id] = q.default ?? "";
      if (q.other) a[`${q.id}__other`] = "";
    }
  }
  return a;
}

function isVisible(q, answers) {
  if (!q.showIf) return true;
  const v = answers[q.showIf.id];
  const want = q.showIf.in;
  return Array.isArray(v) ? v.some((x) => want.includes(x)) : want.includes(v);
}

function labelFor(q, value) {
  return q.options?.find((o) => o.value === value)?.label ?? value;
}

function answerText(q, answers) {
  const v = answers[q.id];
  let out;
  if (q.type === "multi") out = (v || []).map((x) => labelFor(q, x)).join("; ");
  else if (q.type === "single") out = labelFor(q, v);
  else out = v;
  const other = answers[`${q.id}__other`];
  if (other) out = out ? `${out}. Note: ${other}` : other;
  return out || "";
}

export default function OnboardingForm({ company: companyFromUrl = "" }) {
  const [who, setWho] = useState({ company: companyFromUrl, name: "", role: "", email: "", phone: "" });
  const [answers, setAnswers] = useState(initialAnswers);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [loaded, setLoaded] = useState(false);

  // Riprende la bozza salvata nel browser.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved?.answers) setAnswers((a) => ({ ...a, ...saved.answers }));
      if (saved?.who) setWho((w) => ({ ...w, ...saved.who, company: companyFromUrl || saved.who.company || "" }));
    } catch {}
    setLoaded(true);
  }, [companyFromUrl]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ who, answers }));
    } catch {}
  }, [who, answers, loaded]);

  const set = (id, value) => setAnswers((a) => ({ ...a, [id]: value }));
  const toggle = (id, value) =>
    setAnswers((a) => {
      const cur = a[id] || [];
      return { ...a, [id]: cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value] };
    });

  const flat = useMemo(
    () =>
      SECTIONS.flatMap((sec) =>
        sec.questions.filter((q) => isVisible(q, answers)).map((q) => ({ section: sec.title, question: q.label, answer: answerText(q, answers) }))
      ),
    [answers]
  );

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/avvio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...who, answers: flat }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={s.page}>
      <header className={s.top}>
        <img src="/assets/images/logos/logo-automis-white.png" alt="Automis" className={s.logo} width="469" height="122" />
        <span className={s.badge}>Modulo di avvio{who.company ? ` · ${who.company}` : ""}</span>
      </header>

      <main className={s.main}>
        {status === "sent" ? (
          <section className={s.done}>
            <h1 className={s.h1}>Ricevuto, grazie!</h1>
            <p className={s.intro}>
              Abbiamo tutto quello che ci serve per configurare il vostro assistente. Vi scriviamo noi se qualcosa non è chiaro. Qui sotto trovate il riepilogo delle
              vostre scelte: potete salvarne una copia.
            </p>
            <button type="button" className={s.btn} onClick={() => window.print()}>
              Salva una copia (PDF)
            </button>
            <Summary flat={flat} who={who} />
          </section>
        ) : (
          <form onSubmit={submit}>
            <h1 className={s.h1}>Come deve lavorare il vostro assistente</h1>
            <p className={s.intro}>
              Abbiamo già scelto per voi le impostazioni che funzionano meglio, quelle che avete visto nella demo, segnate come <b>consigliato</b>. Cambiate solo quello
              che non vi torna, e lasciate pure in bianco quello che non vi è chiaro: potete inviare in qualsiasi momento. Ci vogliono circa 20 minuti, anche a più mani, e potete chiudere e riprendere quando volete: le risposte restano salvate su questo browser.
            </p>

            <nav className={s.toc} aria-label="Sezioni">
              {SECTIONS.map((sec, i) => (
                <a key={sec.id} href={`#${sec.id}`}>
                  {i + 1}. {sec.title}
                </a>
              ))}
            </nav>

            <section className={s.card}>
              <h2 className={s.h2}>Chi compila</h2>
              <div className={s.grid}>
                <Field label="Azienda" required value={who.company} onChange={(v) => setWho({ ...who, company: v })} />
                <Field label="Nome e cognome" required value={who.name} onChange={(v) => setWho({ ...who, name: v })} />
                <Field label="Ruolo" value={who.role} onChange={(v) => setWho({ ...who, role: v })} placeholder="Es. social media manager" />
                <Field label="Email" type="email" required value={who.email} onChange={(v) => setWho({ ...who, email: v })} />
                <Field label="Telefono" value={who.phone} onChange={(v) => setWho({ ...who, phone: v })} />
              </div>
            </section>

            {SECTIONS.map((sec, i) => (
              <section key={sec.id} id={sec.id} className={s.card}>
                <h2 className={s.h2}>
                  {i + 1}. {sec.title}
                </h2>
                {sec.intro && <p className={s.secIntro}>{sec.intro}</p>}
                {sec.questions
                  .filter((q) => isVisible(q, answers))
                  .map((q) => (
                    <Question key={q.id} q={q} answers={answers} set={set} toggle={toggle} />
                  ))}
              </section>
            ))}

            <div className={s.submitRow}>
              <p className={s.partial}>
                Non serve rispondere a tutto: potete inviare anche se qualcosa manca, non vi è chiaro o non vi riguarda. Lo completiamo insieme nella call
                di avvio. Gli unici campi obbligatori sono azienda, nome ed email.
              </p>
              <button type="submit" className={s.btn} disabled={status === "sending"}>
                {status === "sending" ? "Invio in corso…" : "Invia le risposte"}
              </button>
              {status === "error" && (
                <p className={s.error}>
                  Invio non riuscito. Le risposte sono salvate su questo browser: riprovate tra poco, oppure scriveteci a{" "}
                  <a href="mailto:support@automis.ai">support@automis.ai</a>.
                </p>
              )}
              <p className={s.hint}>
                Le risposte servono solo a configurare il vostro assistente. Trattamento dei dati secondo la nostra{" "}
                <a href="/it/privacy-policy">Privacy Policy</a>.
              </p>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required, placeholder }) {
  return (
    <label className={s.field}>
      <span>
        {label}
        {required && " *"}
      </span>
      <input type={type} required={required} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Question({ q, answers, set, toggle }) {
  const v = answers[q.id];
  return (
    <fieldset className={s.q}>
      <legend className={s.qLabel}>{q.label}</legend>
      {q.help && <p className={s.help}>{q.help}</p>}

      {(q.type === "single" || q.type === "multi") && (
        <div className={s.options}>
          {q.options.map((o) => {
            const checked = q.type === "multi" ? (v || []).includes(o.value) : v === o.value;
            return (
              <label key={o.value} className={`${s.opt} ${checked ? s.optOn : ""}`}>
                <input
                  type={q.type === "multi" ? "checkbox" : "radio"}
                  name={q.id}
                  checked={checked}
                  onChange={() => (q.type === "multi" ? toggle(q.id, o.value) : set(q.id, o.value))}
                />
                <span>
                  {o.label}
                  {o.default && <em className={s.rec}>consigliato</em>}
                  {o.note && <small className={s.optNote}>{o.note}</small>}
                </span>
              </label>
            );
          })}
        </div>
      )}

      {q.type === "text" && <input className={s.input} value={v} placeholder={q.placeholder} onChange={(e) => set(q.id, e.target.value)} />}
      {q.type === "textarea" && (
        <textarea className={s.input} rows={q.rows || 4} value={v} placeholder={q.placeholder} onChange={(e) => set(q.id, e.target.value)} />
      )}

      {q.other && (
        <input
          className={`${s.input} ${s.other}`}
          value={answers[`${q.id}__other`]}
          placeholder={q.other === true ? "Note o eccezioni (facoltativo)" : q.other}
          onChange={(e) => set(`${q.id}__other`, e.target.value)}
        />
      )}
    </fieldset>
  );
}

function Summary({ flat, who }) {
  let section = "";
  return (
    <div className={s.summary}>
      <p>
        <b>{who.company}</b> · {who.name}
        {who.role ? ` (${who.role})` : ""} · {who.email}
      </p>
      {flat.map((a, i) => {
        const head = a.section !== section ? (section = a.section) : null;
        return (
          <div key={i}>
            {head && <h3 className={s.sumHead}>{head}</h3>}
            <p className={s.sumQ}>{a.question}</p>
            <p className={s.sumA}>{a.answer || "Nessuna risposta"}</p>
          </div>
        );
      })}
    </div>
  );
}
