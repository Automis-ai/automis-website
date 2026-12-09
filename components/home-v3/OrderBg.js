"use client";
import { useEffect, useRef } from "react";

/*
  Sfondo della hero: «Ordine dal caos» (bozza A, scelta di Luca e Arcangelo il 13/10).
  Quattro fasci di luce dall'alto (due sul telefono) e una nuvola di punti in 3D che fluttua sparsa, come nello spazio.
  Dal 09/12 i punti non si raccolgono più in gruppi (le «nuvolette» non piacevano ad Arcangelo): restano sparsi, e il
  cursore li scosta al passaggio (si spostano, si accendono e tornano al loro posto con una molla). Dove passa un
  fascio i punti si accendono. Nessuna parola nello sfondo.
  - Canvas 2D, nessuna libreria. Fermo fuori schermo e a scheda nascosta.
  - prefers-reduced-motion: un fotogramma fermo.
  - textRef: il blocco del testo, dietro cui i punti si attenuano (il titolo resta protagonista).
  - Allo scroll la nuvola si allarga e sfuma (niente convergenze).
*/
export default function OrderBg({ textRef }) {
  const cvRef = useRef(null);

  useEffect(() => {
    const cv = cvRef.current;
    const host = cv?.parentElement;
    if (!cv || !host) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const rnd = (a, b) => a + Math.random() * (b - a);
    const S = { w: 0, h: 0, mobile: false, mx: 0, my: 0, tmx: 0, tmy: 0, cx: -999, cy: -999, tcx: -999, tcy: -999, vx: 0, vy: 0, p: 0, text: null, mouse: false };
    // il cursore scosta i punti entro R px; la molla li riporta a casa (niente accumuli: la spinta è debole e svanisce)
    const R = 210;
    const tmp = [0, 0, 0];
    let pts = [];

    const inText = (x, y) => S.text && x > S.text.l && x < S.text.r && y > S.text.t && y < S.text.b;

    function beamGeo(t) {
      const { w, h, mx, p } = S;
      const list = S.mobile
        ? [[-0.04, 0.7, 0.45, "60,145,230", 0.1], [1.04, -0.7, 0.45, "60,145,230", 0.1]]
        : [[-0.04, 0.62, 0.5, "60,145,230", 0.11], [0.3, 0.2, 0.32, "87,199,227", 0.07], [0.7, -0.22, 0.32, "87,199,227", 0.07], [1.04, -0.6, 0.5, "60,145,230", 0.11]];
      return list.map(([x, a, bw, rgb, al], i) => ({
        ox: x * w,
        oy: -h * 0.12,
        ang: a + Math.sin(t * 0.00012 + i * 1.7) * 0.1 + mx * 0.05,
        len: h * 1.7,
        hw: (bw * w * (1 - p * 0.7)) / 2,
        rgb,
        al: al * 0.85 * (1 - p),
      }));
    }
    function drawBeams(G) {
      ctx.globalCompositeOperation = "lighter";
      for (const b of G) {
        const ex = b.ox + Math.sin(b.ang) * b.len;
        const ey = b.oy + Math.cos(b.ang) * b.len;
        const nx = Math.cos(b.ang);
        const ny = -Math.sin(b.ang);
        const g = ctx.createLinearGradient(b.ox, b.oy, ex, ey);
        g.addColorStop(0, `rgba(${b.rgb},${b.al})`);
        g.addColorStop(0.55, `rgba(${b.rgb},${b.al * 0.42})`);
        g.addColorStop(1, `rgba(${b.rgb},0)`);
        ctx.fillStyle = g;
        for (let j = 0; j < 3; j++) {
          const hw = b.hw * (0.35 + j * 0.33);
          const h0 = 6 + j * 10;
          ctx.beginPath();
          ctx.moveTo(b.ox + nx * h0, b.oy + ny * h0);
          ctx.lineTo(ex + nx * hw, ey + ny * hw);
          ctx.lineTo(ex - nx * hw, ey - ny * hw);
          ctx.lineTo(b.ox - nx * h0, b.oy - ny * h0);
          ctx.fill();
        }
      }
      ctx.globalCompositeOperation = "source-over";
    }
    function litBy(G, x, y) {
      let best = 0;
      for (const b of G) {
        const dx = x - b.ox;
        const dy = y - b.oy;
        const s = Math.sin(b.ang);
        const c = Math.cos(b.ang);
        const along = dx * s + dy * c;
        if (along <= 0) continue;
        const perp = Math.abs(dx * c - dy * s);
        const hw = b.hw * 0.8 * (along / b.len);
        if (perp < hw) best = Math.max(best, 1 - perp / hw);
      }
      return best;
    }
    function makeProj(rotY, rotX, cx, cy, sc) {
      const cY = Math.cos(rotY), sY = Math.sin(rotY), cX = Math.cos(rotX), sX = Math.sin(rotX);
      return (x, y, z, o) => {
        const X = x * cY + z * sY;
        let Z = -x * sY + z * cY;
        const Y = y * cX - Z * sX;
        Z = y * sX + Z * cX;
        const f = 3.4 / (3.4 + Z);
        o[0] = cx + X * sc * f;
        o[1] = cy + Y * sc * f;
        o[2] = f;
        return o;
      };
    }
    function init() {
      pts = Array.from({ length: S.mobile ? 700 : 1800 }, () => ({
        fx: rnd(-2.4, 2.4), fy: rnd(-1.3, 1.3), fz: rnd(-2, 2), ph: Math.random() * 6.28,
        dx: 0, dy: 0, vx: 0, vy: 0, // scostamento dal cursore (px) e sua velocità
      }));
    }
    function draw(t) {
      const { w, h, mobile, p } = S;
      const ex = 1 + p * 1.6;
      ctx.clearRect(0, 0, w, h);
      const G = beamGeo(t);
      drawBeams(G);
      const sc = mobile ? w * 0.4 : Math.min(w * 0.3, h * 0.5);
      const pr = makeProj(t * 0.00007 + S.mx * 0.5, 0.28 + S.my * 0.18, w / 2, h * 0.52, sc);
      const sec = t / 1000;
      const live = S.mouse && !mobile;
      for (const q of pts) {
        const fx = q.fx + Math.sin(sec * 0.3 + q.ph) * 0.12;
        const fy = q.fy + Math.cos(sec * 0.25 + q.ph) * 0.1;
        const fz = q.fz + Math.sin(sec * 0.2 + q.ph * 2) * 0.12;
        pr(fx * ex, fy * ex, fz * ex, tmp);
        if (tmp[2] <= 0.05) continue;
        // il cursore spinge il punto via da sé e un po' nella direzione in cui si muove; la molla lo riporta indietro
        let ax = -q.dx * 0.035, ay = -q.dy * 0.035;
        let glow = 0; // vicinanza al cursore: i punti attorno si accendono, come nella griglia del Finder
        if (live) {
          const rx = tmp[0] - S.cx, ry = tmp[1] - S.cy;
          const d = Math.hypot(rx, ry);
          if (d < R && d > 0.5) {
            const fall = (1 - d / R) ** 2;
            glow = 1 - d / R; // la luce scende piano, la spinta (fall) solo vicino al cursore
            ax += (rx / d) * fall * 1.6 + S.vx * fall * 0.09;
            ay += (ry / d) * fall * 1.6 + S.vy * fall * 0.09;
          }
        }
        q.vx = q.vx * 0.86 + ax;
        q.vy = q.vy * 0.86 + ay;
        q.dx += q.vx;
        q.dy += q.vy;
        const sx = tmp[0] + q.dx, sy = tmp[1] + q.dy, f = tmp[2];
        const e = Math.min(1, Math.hypot(q.dx, q.dy) / 26); // quanto è scostato: si accende anche lui
        const L = litBy(G, sx, sy);
        const behind = inText(sx, sy);
        // dietro al titolo la base si attenua molto, la luce del cursore un po' meno (il testo resta leggibile)
        const al = ((0.14 + (f - 0.7) * 0.55 + L * 0.4) * (behind ? 0.35 : 1) + (e * 0.35 + glow * glow * 0.75) * (behind ? 0.55 : 1)) * (1 - p);
        const sz = 0.6 + f * 1.1 + e * 0.5 + glow * glow * 1.6;
        ctx.globalAlpha = clamp(al, 0, 1);
        ctx.fillStyle = e > 0.45 || glow > 0.55 ? "#bfe9ff" : f > 1 ? "#8fd3f4" : "#3c91e6";
        ctx.fillRect(sx - sz / 2, sy - sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
    }
    function layout() {
      const r = host.getBoundingClientRect();
      S.w = r.width;
      S.h = r.height;
      S.mobile = S.w < 900;
      const dpr = Math.min(window.devicePixelRatio || 1, S.mobile ? 1.5 : 1.75);
      cv.width = Math.round(S.w * dpr);
      cv.height = Math.round(S.h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const tr = textRef?.current?.getBoundingClientRect();
      S.text = tr ? { l: tr.left - r.left - 20, r: tr.right - r.left + 20, t: tr.top - r.top - 16, b: tr.bottom - r.top + 12 } : null;
      init();
      if (reduce) draw(4000);
    }

    let running = false;
    let loopOn = false;
    let visible = true;
    const frame = (now) => {
      if (!running) {
        loopOn = false;
        return;
      }
      S.mx += (S.tmx - S.mx) * 0.05;
      S.my += (S.tmy - S.my) * 0.05;
      const px = S.cx, py = S.cy;
      S.cx = S.cx < -500 ? S.tcx : S.cx + (S.tcx - S.cx) * 0.14;
      S.cy = S.cy < -500 ? S.tcy : S.cy + (S.tcy - S.cy) * 0.14;
      // velocità del cursore (px per fotogramma), smorzata: trascina appena i punti nella direzione del gesto
      S.vx += ((px < -500 ? 0 : S.cx - px) - S.vx) * 0.25;
      S.vy += ((py < -500 ? 0 : S.cy - py) - S.vy) * 0.25;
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
      S.mouse = true;
      S.tmx = (e.clientX / window.innerWidth) * 2 - 1;
      S.tmy = (e.clientY / window.innerHeight) * 2 - 1;
      const r = host.getBoundingClientRect();
      S.tcx = e.clientX - r.left;
      S.tcy = e.clientY - r.top;
    };
    // il cursore esce dalla finestra o la scheda perde il focus: niente «cursore fantasma», i punti tornano a casa
    const onLeave = () => {
      S.mouse = false;
    };
    const onScroll = () => {
      S.p = clamp(window.scrollY / (host.offsetHeight * 0.75), 0, 1);
      cv.style.opacity = (1 - S.p * 0.9).toFixed(3);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      kick();
    });

    layout();
    onScroll();
    io.observe(host);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    document.addEventListener("visibilitychange", kick);
    document.fonts?.ready?.then(layout);
    kick();
    return () => {
      running = false;
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      document.removeEventListener("visibilitychange", kick);
    };
  }, [textRef]);

  return <canvas ref={cvRef} aria-hidden="true" />;
}
