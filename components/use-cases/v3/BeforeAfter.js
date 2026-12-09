"use client";
import { useEffect, useRef, useState } from "react";
import "./before-after.css";

/*
  Prima / dopo trascinabile (anteprima 09/12/2026, riferimento: il confronto «One prompt, two pages» di usehallmark.com).
  Due pannelli con la stessa impaginazione: a sinistra della linea «prima», a destra «con Automis».
  Quando entra in vista la linea passa da sola da destra a sinistra (il prima diventa dopo, una colonna alla volta),
  poi si trascina (mouse, tocco, frecce da tastiera) o si sceglie con i due bottoni.
  data: { beforeTag, afterTag, hint, dragLabel, rows: [{ label, before: { figure, note? }, after: { figure, note? } }] }
  size: "figures" (numeri grandi, casi studio) | "text" (frasi intere: pagine Sistemi e Voice AI)
*/
const REST = 0; // dove si ferma la linea dopo il passaggio (la maniglia resta a bordo, fuori dal testo)
const NUDGE = 30; // fin dove arriva la spintarella

function Panel({ kind, tag, rows }) {
  return (
    <div className={`ba__panel ba__panel--${kind}`}>
      <span className="ba__tag">
        <i aria-hidden="true" />
        {tag}
      </span>
      <ul className="ba__cols">
        {rows.map((r) => (
          <li key={r.label} className="ba__col">
            <span className="ba__label">{r.label}</span>
            <b className="ba__fig font-display">{r[kind].figure}</b>
            {r[kind].note ? <span className="ba__note">{r[kind].note}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BeforeAfter({ data, size = "figures" }) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const [pos, setPos] = useState(100);
  const [mode, setMode] = useState(""); // "glide" = passaggio lungo, "nudge" = spintarella, "" = segue il dito
  const [touched, setTouched] = useState(false);
  const touchedRef = useRef(false);
  const drag = useRef(false);

  // Entrata: la linea passa una volta da «prima» a «dopo». Poi, finché nessuno la tocca, ogni ~6 s fa una
  // spintarella (mostra un pezzo di «prima» e torna), al massimo 3 volte: si capisce che si può trascinare
  // senza che i numeri cambino da soli mentre uno li legge.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const T = [];
    const later = (fn, ms) => T.push(setTimeout(fn, ms));
    const nudge = (n) => {
      if (touchedRef.current || n >= 3) return;
      setMode("nudge");
      setPos(NUDGE);
      later(() => {
        if (touchedRef.current) return;
        setPos(REST);
        later(() => nudge(n + 1), 5600);
      }, 1000);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || e.intersectionRatio < 0.6) return;
        io.disconnect();
        if (reduce) return setPos(REST);
        later(() => {
          setMode("glide");
          setPos(REST);
          later(() => nudge(0), 1700 + 2600);
        }, 450);
      },
      { threshold: [0, 0.6, 1] }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      T.forEach(clearTimeout);
    };
  }, []);

  const touch = () => {
    touchedRef.current = true;
    setTouched(true);
  };
  const fromX = (clientX) => {
    const r = stageRef.current.getBoundingClientRect();
    return Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
  };
  const onDown = (e) => {
    touch();
    drag.current = true;
    setMode("");
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setPos(fromX(e.clientX));
  };
  const onMove = (e) => {
    if (drag.current) setPos(fromX(e.clientX));
  };
  const onUp = () => {
    drag.current = false;
  };
  const onKey = (e) => {
    const step = e.shiftKey ? 20 : 5;
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + step));
    else return;
    touch();
    setMode("");
    e.preventDefault();
  };
  const snap = (p) => {
    touch();
    setMode("glide");
    setPos(p);
  };
  const showingBefore = pos > 50;

  return (
    <div ref={rootRef} className={`ba${size === "text" ? " ba--text" : ""}${mode ? ` ba--${mode}` : ""}${touched ? " is-touched" : ""}`} style={{ "--ba-pos": `${pos}%` }}>
      <div className="ba__switch" role="group">
        <button type="button" className={showingBefore ? "is-on" : ""} onClick={() => snap(100)}>
          {data.beforeTag}
        </button>
        <button type="button" className={!showingBefore ? "is-on" : ""} onClick={() => snap(REST)}>
          {data.afterTag}
        </button>
      </div>
      <div
        ref={stageRef}
        className="ba__stage dsv3-glass"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <Panel kind="after" tag={data.afterTag} rows={data.rows} />
        <div className="ba__clip">
          <Panel kind="before" tag={data.beforeTag} rows={data.rows} />
        </div>
        <div className="ba__line">
          {!touched && pos < 50 ? <span className="ba__drag">{data.dragLabel}</span> : null}
          <span
            className="ba__handle"
            role="slider"
            tabIndex={0}
            aria-label={data.hint}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(100 - pos)}
            onKeyDown={onKey}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
      <p className="ba__hint">{data.hint}</p>
    </div>
  );
}
