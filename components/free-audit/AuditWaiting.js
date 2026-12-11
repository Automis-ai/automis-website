"use client";
import { useEffect, useState } from "react";
import { FA } from "./copy";
import MiniChart from "./MiniCharts";

// Ogni passaggio della generazione ha il suo mini grafico, nell'ordine in cui lavora audit.py.
const STEP_CHART = ["maps", "site", "social", "ai", "seo", "priorities"];

/*
  Schermata di attesa dopo l'invio. Tre stati:
  - "live": i passaggi avanzano e l'audit «si costruisce» a destra. Oggi i tempi sono simulati
    (anteprima, NEXT_PUBLIC_FREE_AUDIT_DEMO=1); con il job vero vanno letti dal suo stato, e «Fatto»
    deve comparire solo quando l'audit è partito davvero per email.
  - "night": la richiesta è arrivata tra le 23 e le 8 di Lisbona (req.readyBy dall'API): in coda, esce la mattina.
  - "queued": senza job e senza anteprima: richiesta ricevuta, arriva entro 30 minuti.
*/
export const DEMO = process.env.NEXT_PUBLIC_FREE_AUDIT_DEMO === "1";
// Secondi dall'invio in cui ogni passaggio finisce, nel job di produzione con i passaggi in parallelo
// (stima + misure del 10/12/2026: crawl 5 s, PageSpeed 9-48 s, scrittura con claude -p 39 s, PDF 3 s; le recensioni
// DataForSEO partono subito dopo Maps e sono il collo di bottiglia). Caso tipico ~4 min, peggiore ~17 min.
// In anteprima i box seguono questi tempi; con ?veloce=1 vanno 12 volte più svelti. In produzione li muove il job.
const DONE_AT_S = [12, 37, 45, 100, 195, 240];
const TIME_LOCALE = { it: "it-IT", en: "en-GB", pt: "pt-PT" };

function readyTime(iso, locale) {
  try {
    return new Date(iso).toLocaleTimeString(TIME_LOCALE[locale], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

function host(site) {
  try {
    const u = new URL(/^https?:\/\//i.test(site) ? site : `https://${site}`);
    return /google\.|goo\.gl|g\.page/.test(u.hostname) ? null : u.hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

// Stati finali: finito il giro, il polling si ferma. «review» e «held» no: l'audit può ancora uscire.
const FINAL = new Set(["delivered", "notfound", "uncovered", "failed", "cancelled"]);
const POLL_MS = 4000;
const POLL_MAX_MS = 45 * 60 * 1000;

export default function AuditWaiting({ locale, req }) {
  const t = FA[locale].wait;
  const n = t.steps.length;
  const poll = !DEMO && !!(req?.id && req?.key);
  const mode = req?.readyBy ? "night" : DEMO ? "live" : "queued";
  const live = mode === "live";
  const [step, setStep] = useState(live ? 0 : n); // indice del passaggio in corso; n = finito
  const [srv, setSrv] = useState(null); // ultima risposta di /api/free-audit/status: { status, steps, readyBy }

  useEffect(() => {
    if (!live || step >= n) return;
    const fast = new URLSearchParams(window.location.search).get("veloce") === "1" ? 12 : 1;
    const wait = (DONE_AT_S[step] - (step ? DONE_AT_S[step - 1] : 0)) * 1000 / fast;
    const id = setTimeout(() => setStep((s) => s + 1), wait);
    return () => clearTimeout(id);
  }, [live, step, n]);

  // Stato vero dalla coda: ogni 4 s, in pausa a scheda nascosta, fino a uno stato finale o a 45 minuti.
  useEffect(() => {
    if (!poll) return;
    let stop = false;
    let timer = null;
    const t0 = Date.now();
    const tick = async () => {
      timer = null;
      if (stop || document.hidden || Date.now() - t0 > POLL_MAX_MS) return; // a scheda nascosta riprende onVisible
      try {
        const r = await fetch(`/api/free-audit/status?id=${encodeURIComponent(req.id)}&key=${encodeURIComponent(req.key)}`, { cache: "no-store" });
        const d = await r.json().catch(() => null);
        if (!stop && r.ok && d?.ok) {
          setSrv(d);
          if (FINAL.has(d.status)) return;
        }
      } catch {
        /* rete assente: si riprova al prossimo giro */
      }
      if (!stop) timer = setTimeout(tick, POLL_MS);
    };
    const onVisible = () => {
      if (!document.hidden && !timer && !stop && Date.now() - t0 <= POLL_MAX_MS) tick();
    };
    const wrapped = () => {
      if (document.hidden) {
        clearTimeout(timer);
        timer = null;
      } else {
        onVisible();
      }
    };
    document.addEventListener("visibilitychange", wrapped);
    tick();
    return () => {
      stop = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", wrapped);
    };
  }, [poll, req?.id, req?.key]);

  const domain = host(req?.site || "");
  const status = poll ? srv?.status : null;
  const readyBy = poll && srv ? srv.readyBy : req?.readyBy;
  const night = (status ? status === "queued" : mode === "night") && readyBy && new Date(readyBy).getTime() > Date.now();

  // Cosa mostrare: titolo, sottotitolo, stato di ogni passaggio, se il timbro «fatto» è acceso.
  let title;
  let sub;
  let states;
  let done = false;
  if (poll && srv) {
    const real = Array.isArray(srv.steps) && srv.steps.length === n ? srv.steps : Array(n).fill("todo");
    const allOk = Array(n).fill("ok");
    states = real;
    if (status === "delivered") ({ title, sub, states, done } = { title: t.done, sub: t.doneSub, states: allOk, done: true });
    else if (status === "review" || status === "approved" || status === "cancelled") ({ title, sub, states } = { title: t.reviewTitle, sub: t.reviewSub, states: allOk });
    else if (status === "held") ({ title, sub } = { title: t.heldTitle, sub: t.heldSub });
    else if (status === "notfound") ({ title, sub } = { title: t.notfoundTitle, sub: t.notfoundSub });
    else if (status === "uncovered") ({ title, sub } = { title: t.uncoveredTitle, sub: t.uncoveredSub });
    else if (status === "failed") ({ title, sub } = { title: t.failedTitle, sub: t.failedSub });
    else if (night) ({ title, sub, states } = { title: t.nightTitle, sub: t.nightSub.replace("{time}", readyTime(readyBy, locale)), states: Array(n).fill("todo") });
    else if (status === "running" || (status === "queued" && real.some((x) => x !== "todo"))) ({ title, sub } = { title: t.title, sub: t.sub });
    else ({ title, sub, states } = { title: t.queuedTitle, sub: t.queuedSub, states: Array(n).fill("todo") });
  } else {
    done = live && step >= n;
    title = done ? t.done : live ? t.title : mode === "night" ? t.nightTitle : t.queuedTitle;
    sub = done ? t.doneSub : live ? t.sub : mode === "night" ? t.nightSub.replace("{time}", readyTime(req.readyBy, locale)) : t.queuedSub;
    states = t.steps.map((_, i) => (!live ? "todo" : i < step ? "ok" : i === step ? "run" : "todo"));
  }
  // Nel percorso vero i riquadri si accendono col loro passaggio; nelle schermate statiche restano tutti accesi, come prima.
  const tilesFollowSteps = poll && srv && ["running", "review", "delivered"].includes(status);

  return (
    <div className={`fa-wait${done ? " is-done" : ""}`} aria-live="polite">
      <div className="fa-wait__grid">
        <div className="fa-wait__left">
          <h2 className="fa-wait__title font-display">{title}</h2>
          <p className="fa-wait__sub">{sub}</p>
          <ol className="fa-steps">
            {t.steps.map((s, i) => {
              const state = states[i] === "skip" ? "ok" : states[i] === "run" || states[i] === "ok" ? states[i] : "todo";
              return (
                <li key={s} className={`fa-step is-${state}`}>
                  <i aria-hidden="true" />
                  <span>{s}</span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="fa-build" aria-hidden="true">
          <div className="fa-build__head">
            <span className="fa-build__logo">AUTOMIS</span>
            <span className="fa-build__for">{domain || FA[locale].hero.pill}</span>
          </div>
          <div className="fa-build__tiles">
            {STEP_CHART.map((k, i) => {
              const on = tilesFollowSteps ? states[i] !== "todo" : poll || !live ? true : i < step || (i === step && !done);
              const run = tilesFollowSteps ? states[i] === "run" : live && i === step;
              return (
                <div key={k} className={`fa-tile${on ? " is-on" : ""}${run ? " is-run" : ""}`}>
                  <MiniChart k={k} />
                </div>
              );
            })}
          </div>
          <div className={`fa-build__stamp${done ? " is-on" : ""}`}>{FA[locale].trust[2]}</div>
        </div>
      </div>

      {/* a testi già scritti le risposte non cambiano più l'audit: le domande spariscono */}
      {!status || status === "queued" || status === "running" || status === "held" ? <Details locale={locale} req={req} /> : null}
    </div>
  );
}

function Details({ locale, req }) {
  const q = FA[locale].wait.q;
  const [v, setV] = useState({ goal: "", n1: "", n2: "" });
  const [state, setState] = useState("idle"); // idle | busy | sent
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));
  const num = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value.replace(/[^\d.,]/g, "").slice(0, 9) }));

  async function send(e) {
    e.preventDefault();
    if (state !== "idle") return;
    setState("busy");
    try {
      await fetch("/api/free-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "details", id: req?.id, key: req?.key, email: req?.email, name: req?.name || "", goal: v.goal, n1: v.n1, n2: v.n2, locale }),
      });
    } catch {
      /* le risposte sono facoltative: non blocchiamo nessuno */
    }
    setState("sent");
  }

  if (state === "sent") return <p className="fa-q__thanks">{q.thanks}</p>;

  return (
    <form className="fa-q" onSubmit={send}>
      <div className="fa-q__head">
        <h3 className="font-display">{q.title}</h3>
        <p>{q.why}</p>
      </div>
      <fieldset className="fa-q__goals">
        <legend>{q.goal}</legend>
        <div>
          {q.goals.map((g) => (
            <label key={g} className={`fa-chip${v.goal === g ? " is-on" : ""}`}>
              <input type="radio" name="fa-goal" value={g} checked={v.goal === g} onChange={set("goal")} />
              {g}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="fa-q__nums">
        <label className="fa-field">
          <span>{q.n1}</span>
          <input type="text" inputMode="numeric" value={v.n1} onChange={num("n1")} placeholder={q.n1Ph} />
        </label>
        <label className="fa-field">
          <span>{q.n2}</span>
          <input type="text" inputMode="decimal" value={v.n2} onChange={num("n2")} placeholder={q.n2Ph} />
        </label>
      </div>
      <button className="hv3-btn hv3-btn--g fa-q__send" type="submit" disabled={state === "busy" || (!v.goal && !v.n1 && !v.n2)}>
        {q.send}
      </button>
    </form>
  );
}
