"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { addLangPrefix } from "@/lib/locales";
import LoopVideo from "@/components/ui/LoopVideo";
import ToolsStrip from "@/components/home/ToolsStrip";
import ScrollRow from "./ScrollRow";
import { homeCopy } from "./copy";
import "./home-v3.css";

// Il canvas arriva dopo il testo: il titolo della hero si vede subito, l'effetto si aggiunge.
const OrderBg = dynamic(() => import("./OrderBg"), { ssr: false });

const localeOf = (p) => (p?.startsWith("/pt") ? "pt" : p?.startsWith("/it") ? "it" : "en");

const ICONS = {
  marketing: '<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path d="M8 6v8"/>',
  sales: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  support: '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/>',
  admin: '<path d="M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3"/><circle cx="18" cy="18" r="3"/><path d="M18 14v1M18 21v1M14 18h1M21 18h1"/>',
  "company-brain": '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/>',
};
export const Icon = ({ k }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[k] }} />
);

export function HeroV3() {
  const locale = localeOf(usePathname());
  const t = homeCopy(locale).hero;
  const textRef = useRef(null);
  const inRef = useRef(null);

  // allo scroll il testo sfuma e sale di poco, insieme allo sfondo
  useEffect(() => {
    const el = inRef.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.75)));
      el.style.opacity = (1 - p * 1.5).toFixed(3);
      el.style.transform = `translate3d(0,${(-p * 50).toFixed(1)}px,0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="hero" className="hv3 hv3-hero">
      <div className="hv3-hero__bg">
        <OrderBg textRef={textRef} />
      </div>
      <div className="hv3-hero__veil" />
      <div ref={inRef} className="hv3-hero__in">
        <div ref={textRef} className="flex flex-col items-center">
          <span className="hv3-pill">{t.eyebrow}</span>
          <h1 className="hv3-h1 font-display">
            {t.titlePre}
            <em>{t.titleAccent}</em>
            {t.titlePost}
            <span className="hv3-h1__tail">{t.titleTail}</span>.
          </h1>
          <p className="hv3-hero__lead">{t.lead}</p>
          <div className="hv3-ctas">
            <a className="hv3-btn hv3-btn--p" href="#book">
              {t.cta}
            </a>
            <a className="hv3-btn hv3-btn--g" href="#sistemi">
              {t.ctaSecondary}
            </a>
          </div>
        </div>
        {/* Tre numeri veri sotto i bottoni (09/12, anteprima): i valori arrivano dai file dei casi studio, aggiornati ogni mese.
            Fuori da textRef: la zona in cui i punti si attenuano resta quella del titolo e dei bottoni. */}
        {t.proof ? (
          <ul className="hv3-proof" aria-label={t.proof.label}>
            {t.proof.items.map((s) => (
              <li key={s.text}>
                <Link className="hv3-proof__it" href={addLangPrefix(`/use-cases/${s.slug}`, locale)}>
                  <span className="hv3-proof__n font-display">{s.value}</span>
                  <span className="hv3-proof__t">{s.text}</span>
                  <span className="hv3-proof__w">{s.who}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

export function JourneyV3() {
  const locale = localeOf(usePathname());
  const t = homeCopy(locale).journey;
  return (
    <section id="journey" className="hv3 hv3-journey">
      <div className="hv3-journey__tools">
        <ToolsStrip />
      </div>
      <div className="hv3-head">
        <span className="hv3-eyebrow">{t.eyebrow}</span>
        <h2 className="hv3-h2 font-display">{t.title}</h2>
      </div>
      <div className="hv3-journey__frame">
        <div className="hv3-glass" role="img" aria-label={t.videoLabel}>
          <LoopVideo base={`/media/homepage-journey/${locale}`} />
        </div>
      </div>
    </section>
  );
}

export function SystemsV3() {
  const locale = localeOf(usePathname());
  const t = homeCopy(locale).systems;

  // Quattro schede: ci stanno tutte nello schermo, niente scorrimento laterale (14/10).
  const head = (
    <div className="hv3-head">
      <span className="hv3-eyebrow">{t.eyebrow}</span>
      <h2 className="hv3-h2 font-display">{t.title}</h2>
    </div>
  );

  return (
    <section id="sistemi" className="hv3 hv3-systems hv3-systems--four">
      <ScrollRow head={head}>
        {t.items.map((s) => (
          <article key={s.slug} className="hv3-scard" data-chapter={s.chapter}>
            <span className="hv3-scard__chap">{t.chapters[s.chapter]}</span>
            <span className="hv3-scard__ico">
              <Icon k={s.slug} />
            </span>
            <h3 className="font-display">{s.title}</h3>
            <p className="hv3-scard__line">{s.line}</p>
            <div className="hv3-scard__pain">
              <b>{t.pain}</b>
              <span>{s.pain}</span>
            </div>
            <div className="hv3-scard__gain">
              <b>{t.gain}</b>
              <span>{s.gain}</span>
            </div>
            <details className="hv3-more">
              <summary>{t.more}</summary>
              <p>{s.more}</p>
            </details>
            <Link className="hv3-scard__go" href={addLangPrefix(`/systems/${s.slug}`, locale)}>
              {t.go} <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </ScrollRow>
    </section>
  );
}

export function CasesV3() {
  const locale = localeOf(usePathname());
  const t = homeCopy(locale).cases;
  const head = (
    <div className="hv3-head">
      <span className="hv3-eyebrow">{t.eyebrow}</span>
      <h2 className="hv3-h2 font-display">{t.title}</h2>
      {t.lead ? <p className="hv3-lead">{t.lead}</p> : null}
    </div>
  );
  return (
    <section id="casi" className="hv3 hv3-tone hv3-cases">
      <ScrollRow head={head}>
        {t.items.map((c) => (
          <article key={c.slug} className="hv3-ccard">
            <div className="hv3-ccard__top">
              <span className="hv3-ccard__logo">
                <img src={c.logo} alt={c.client} loading="lazy" />
              </span>
              {c.tag ? <span className="hv3-ccard__tag">{c.tag}</span> : null}
            </div>
            <div className="hv3-ccard__stat font-display">
              {c.approx ? <small>{t.approx}</small> : null}
              {c.stat}
            </div>
            <div className="hv3-ccard__lab">{c.label}</div>
            {c.lines ? (
              <ul className="hv3-ccard__lines">
                {c.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            ) : null}
            <div className="hv3-ccard__who">
              <b>{c.client}</b>
              {c.meta}
            </div>
            <Link className="hv3-ccard__go" href={addLangPrefix(`/use-cases/${c.slug}`, locale)}>
              {t.read} <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </ScrollRow>
    </section>
  );
}

// Le obiezioni dei titolari prima della call (09/12, anteprima). Risposte riprese da /how-we-work e /voice-ai.
// <details> nativi: niente JavaScript, si aprono anche con la tastiera.
export function FaqV3() {
  const locale = localeOf(usePathname());
  const t = homeCopy(locale).faq;
  if (!t) return null;
  return (
    <section id="faq" className="hv3 hv3-faq">
      <div className="hv3-head">
        <span className="hv3-eyebrow">{t.eyebrow}</span>
        <h2 className="hv3-h2 font-display">{t.title}</h2>
      </div>
      <div className="hv3-faq__list">
        {t.items.map((it) => (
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
  );
}

// Fascia in blu attorno ai founder (le sezioni «chiare» sono blu, scelta del 13/10).
export function ToneV3({ children, className = "" }) {
  return <div className={`hv3 hv3-tone ${className}`}>{children}</div>;
}
