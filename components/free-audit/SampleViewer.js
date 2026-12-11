"use client";
import { useRef, useState } from "react";
import { FA } from "./copy";

// Esempio sfogliabile: le 9 pagine del PDF come immagini, niente download.
// Le immagini vengono da ~/Automations/sandbox/free-ai-audit/runs/sample (attività di fantasia).
const src = (l, i, thumb) => `/assets/free-ai-audit/sample/${l}/p${i + 1}${thumb ? "-t" : ""}.webp`;

export default function SampleViewer({ locale }) {
  const t = FA[locale].sample;
  const n = t.pages.length;
  const [i, setI] = useState(0);
  const touch = useRef(null);
  const go = (d) => setI((x) => (x + d + n) % n);

  return (
    <div
      className="fa-viewer"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={t.title}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div
        className="fa-viewer__stage"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <span className="fa-viewer__badge">{t.badge}</span>
        <img key={i} className="fa-viewer__img" src={src(locale, i)} width="1600" height="1131" alt={`${t.pages[i]} (${i + 1} ${t.of} ${n})`} />
        <button type="button" className="fa-viewer__nav is-prev" onClick={() => go(-1)} aria-label={t.prev}>
          ‹
        </button>
        <button type="button" className="fa-viewer__nav is-next" onClick={() => go(1)} aria-label={t.next}>
          ›
        </button>
      </div>
      <div className="fa-viewer__bar">
        <span className="fa-viewer__count">
          {i + 1} {t.of} {n} · <b>{t.pages[i]}</b>
        </span>
      </div>
      <div className="fa-viewer__thumbs">
        {t.pages.map((p, k) => (
          <button key={p} type="button" className={`fa-thumb${k === i ? " is-on" : ""}`} onClick={() => setI(k)} aria-label={`${k + 1}. ${p}`} aria-current={k === i}>
            <img src={src(locale, k, true)} width="400" height="283" alt="" loading="lazy" />
          </button>
        ))}
      </div>
      {/* precarica la pagina successiva */}
      <link rel="prefetch" as="image" href={src(locale, (i + 1) % n)} />
    </div>
  );
}
