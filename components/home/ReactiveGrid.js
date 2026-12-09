"use client";
import { useEffect, useRef } from "react";

/*
  Griglia di punti che reagisce al cursore (anteprima 09/12/2026, riferimento OriginKit Reactive Grid).
  Sta dietro una sezione (il genitore deve essere `relative` e `isolate`; un elemento con data-grid-avoid resta senza luce): i punti vicini al mouse crescono e si
  accendono di blu, poi si spengono piano (lasciano una scia). Senza mouse (telefono) passa una piega di luce lenta.
  Canvas 2D, fermo fuori schermo; prefers-reduced-motion: griglia ferma.
*/
export default function ReactiveGrid({ gap = 26, radius = 200 }) {
  const cvRef = useRef(null);

  useEffect(() => {
    const cv = cvRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const S = { w: 0, h: 0, cols: 0, rows: 0, g: gap, mx: -9999, my: -9999, last: -1e9 };
    let E = new Float32Array(0);

    function layout() {
      const r = cv.getBoundingClientRect();
      S.w = r.width;
      S.h = r.height;
      S.g = S.w < 700 ? Math.round(gap * 0.85) : gap;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(S.w * dpr);
      cv.height = Math.round(S.h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      S.cols = Math.ceil(S.w / S.g) + 1;
      S.rows = Math.ceil(S.h / S.g) + 1;
      E = new Float32Array(S.cols * S.rows);
      draw(0);
    }

    function draw(now) {
      const { w, h, cols, rows, g, mx, my } = S;
      const sec = now / 1000;
      const ox = (w - (cols - 1) * g) / 2;
      const oy = (h - (rows - 1) * g) / 2;
      const idle = now - S.last > 2500;
      // niente luce dietro il riquadro del quiz ([data-grid-avoid]): chi risponde non deve avere puntini che si accendono sotto le risposte
      const cr = cv.getBoundingClientRect();
      const av = cv.parentElement?.querySelector("[data-grid-avoid]")?.getBoundingClientRect();
      const A = av ? { l: av.left - cr.left - 8, r: av.right - cr.left + 8, t: av.top - cr.top - 8, b: av.bottom - cr.top + 8 } : null;
      ctx.clearRect(0, 0, w, h);
      // punti spenti: un solo percorso
      ctx.fillStyle = "rgba(180,194,255,0.24)";
      ctx.beginPath();
      const hot = [];
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * g;
          const y = oy + j * g;
          const k = j * cols + i;
          let t = 0;
          if (!idle) {
            const d = Math.hypot(x - mx, y - my);
            if (d < radius) t = (1 - d / radius) ** 2;
          } else if (!reduce) {
            const s = Math.sin(x * 0.006 + y * 0.004 - sec * 0.9);
            t = s > 0.95 ? ((s - 0.95) / 0.05) * 0.55 : 0;
          }
          E[k] += (t - E[k]) * (t > E[k] ? 0.3 : 0.045);
          if (A && x > A.l && x < A.r && y > A.t && y < A.b) E[k] = 0;
          if (E[k] > 0.03) hot.push(x, y, E[k]);
          else ctx.rect(x - 0.85, y - 0.85, 1.7, 1.7);
        }
      }
      ctx.fill();
      for (let q = 0; q < hot.length; q += 3) {
        const e = hot[q + 2];
        ctx.fillStyle = e > 0.5 ? `rgba(191,233,255,${0.45 + e * 0.55})` : `rgba(60,145,230,${0.35 + e * 0.9})`;
        ctx.beginPath();
        ctx.arc(hot[q], hot[q + 1], 1.1 + e * 3.4, 0, 6.2832);
        ctx.fill();
      }
    }

    let running = false;
    let loopOn = false;
    let visible = false;
    const frame = (now) => {
      if (!running) {
        loopOn = false;
        return;
      }
      draw(now);
      requestAnimationFrame(frame);
    };
    const kick = () => {
      running = visible && !document.hidden && !reduce;
      if (running && !loopOn) {
        loopOn = true;
        requestAnimationFrame(frame);
      }
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = cv.getBoundingClientRect();
      S.mx = e.clientX - r.left;
      S.my = e.clientY - r.top;
      S.last = performance.now();
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      kick();
    });
    const ro = new ResizeObserver(layout);

    layout();
    io.observe(cv);
    ro.observe(cv);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", kick);
    return () => {
      running = false;
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", kick);
    };
  }, [gap, radius]);

  return (
    <canvas
      ref={cvRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)",
        maskImage: "linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)",
      }}
    />
  );
}
