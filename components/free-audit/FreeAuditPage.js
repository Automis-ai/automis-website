"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import PageHeroV3 from "@/components/home-v3/PageHeroV3";
import { CasesV3 } from "@/components/home-v3/HomeV3";
import { FA, SECTION_KEYS, localeOf, HANDOFF_KEY } from "./copy";
import AuditForm from "./AuditForm";
import AuditWaiting, { DEMO } from "./AuditWaiting";
import { Eye, Lock, Trash2, Mail } from "lucide-react";
import MiniChart from "./MiniCharts";
import SampleViewer from "./SampleViewer";
import "@/components/home-v3/home-v3.css";
import "./free-audit.css";

const SAFE_ICONS = [Eye, Lock, Trash2, Mail];
const PRIVACY = { en: "/privacy-policy", it: "/it/privacy-policy", pt: "/pt/privacy-policy" };

function useInView(ref) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || on) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, on]);
  return on;
}

function GetCard({ k, item, n }) {
  const ref = useRef(null);
  const on = useInView(ref);
  return (
    <article ref={ref} className={`fa-card${on ? " is-on" : ""}`}>
      <div className="fa-card__viz">
        <MiniChart k={k} />
      </div>
      <span className="fa-card__n">{String(n).padStart(2, "0")}</span>
      <h3 className="font-display">{item.t}</h3>
      <p>{item.p}</p>
    </article>
  );
}

export default function FreeAuditPage() {
  const locale = localeOf(usePathname());
  const c = FA[locale];
  const [req, setReq] = useState(null);

  // Arrivo dal box in home: la richiesta è già partita, mostriamo subito l'attesa.
  // Solo in anteprima (DEMO): ?demo=attesa apre la schermata di attesa, ?demo=notte quella delle richieste notturne.
  useEffect(() => {
    if (DEMO) {
      const demo = new URLSearchParams(window.location.search).get("demo");
      if (demo === "attesa" || demo === "notte") {
        const t = new Date();
        t.setDate(t.getDate() + 1);
        t.setHours(9, 30, 0, 0);
        setReq({ site: "https://www.iltuosito.it", email: "anteprima@example.com", name: "", readyBy: demo === "notte" ? t.toISOString() : null });
        return;
      }
    }
    try {
      const raw = sessionStorage.getItem(HANDOFF_KEY);
      if (raw) {
        sessionStorage.removeItem(HANDOFF_KEY);
        setReq(JSON.parse(raw));
      }
    } catch {
      /* sessionStorage non disponibile: resta il form */
    }
  }, []);

  const sent = (r) => {
    setReq(r);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <PageHeroV3
        id="top"
        className={`fa-hero${req ? " is-waiting" : ""}`}
        eyebrow={c.hero.pill}
        title={c.hero.title}
        highlight={c.hero.highlight}
        lead={req ? null : c.hero.lead}
        belowWide
        below={
          req ? (
            <AuditWaiting locale={locale} req={req} />
          ) : (
            <div className="fa-herobox">
              <ul className="fa-trust">
                {c.trust.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <AuditForm locale={locale} onSent={sent} />
            </div>
          )
        }
      />

      <section id="cosa-ricevi" className="hv3 fa-sec fa-get">
        <div className="hv3-head">
          <span className="hv3-eyebrow">{c.get.eyebrow}</span>
          <h2 className="hv3-h2 font-display">{c.get.title}</h2>
          <p className="hv3-lead">{c.get.lead}</p>
        </div>
        <div className="fa-get__grid">
          {SECTION_KEYS.map((k, i) => (
            <GetCard key={k} k={k} item={c.get.items[i]} n={i + 1} />
          ))}
        </div>
      </section>

      <section id="sample" className="hv3 hv3-tone fa-sec fa-sample">
        <div className="hv3-head">
          <span className="hv3-eyebrow">{c.sample.eyebrow}</span>
          <h2 className="hv3-h2 font-display">{c.sample.title}</h2>
          <p className="hv3-lead">{c.sample.lead}</p>
        </div>
        <SampleViewer locale={locale} />
      </section>

      <section className="hv3 fa-sec fa-how">
        <div className="hv3-head">
          <span className="hv3-eyebrow">{c.how.eyebrow}</span>
          <h2 className="hv3-h2 font-display">{c.how.title}</h2>
        </div>
        <ol className="fa-how__steps">
          {c.how.steps.map((s, i) => (
            <li key={s.t}>
              <span className="fa-how__n font-display">{i + 1}</span>
              <h3 className="font-display">{s.t}</h3>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="dati" className="hv3 hv3-tone fa-sec fa-safe">
        <div className="hv3-head">
          <span className="hv3-eyebrow">{c.safe.eyebrow}</span>
          <h2 className="hv3-h2 font-display">{c.safe.title}</h2>
        </div>
        <ul className="fa-safe__grid">
          {c.safe.items.map((it, i) => {
            const Ico = SAFE_ICONS[i];
            return (
              <li key={it.t}>
                <span className="fa-safe__ico">
                  <Ico strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="font-display">{it.t}</h3>
                <p>{it.p}</p>
              </li>
            );
          })}
        </ul>
        <p className="fa-safe__more">
          <a href={PRIVACY[locale]}>{c.safe.more} →</a>
        </p>
      </section>

      <section id="faq" className="hv3 hv3-faq fa-sec">
        <div className="hv3-head">
          <span className="hv3-eyebrow">{c.faq.eyebrow}</span>
          <h2 className="hv3-h2 font-display">{c.faq.title}</h2>
        </div>
        <div className="hv3-faq__list">
          {c.faq.items.map((it) => (
            <details key={it.q} className="hv3-faq__item">
              <summary className="hv3-faq__q">
                <span>{it.q}</span>
                <span className="hv3-faq__ico" aria-hidden="true" />
              </summary>
              <p className="hv3-faq__a">{it.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CasesV3 />

      <section className="hv3 fa-sec fa-final">
        <div className="hv3-head">
          <span className="hv3-eyebrow">{c.final.eyebrow}</span>
          <h2 className="hv3-h2 font-display">{c.final.title}</h2>
          <p className="hv3-lead">{c.final.lead}</p>
        </div>
        <div className="fa-final__form">
          {req ? (
            <p className="fa-final__sent">
              <a href="#top">{FA[locale].wait.title} ↑</a>
            </p>
          ) : (
            <AuditForm locale={locale} onSent={sent} idPrefix="fa2" />
          )}
        </div>
      </section>
    </>
  );
}
