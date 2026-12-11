// Mini versioni dei grafici del PDF dell'audit: le card «Cosa ricevi» e la schermata di attesa.
// SVG puro: si disegnano quando il contenitore riceve la classe `is-on` (vedi free-audit.css).
const A = "#57c7e3"; // azzurro
const G = "#FEC458"; // oro, una volta per grafico
const D = "rgba(255,255,255,0.16)"; // tracce spente

function Bar({ x, y, w, h = 6, c = A, i = 0 }) {
  return <rect className="fa-grow" style={{ "--i": i }} x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;
}

function Summary() {
  return (
    <>
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <circle className="fa-pop" style={{ "--i": r }} cx="10" cy={14 + r * 22} r="6" fill={r === 0 ? G : A} />
          <rect x="22" y={11 + r * 22} width="90" height="6" rx="3" fill={D} />
          <Bar x={22} y={11 + r * 22} w={[78, 60, 46][r]} i={r} c="rgba(255,255,255,0.75)" />
        </g>
      ))}
    </>
  );
}

function Maps() {
  const star = "M0,-5 L1.5,-1.6 5,-1.5 2.3,0.8 3.1,4.3 0,2.4 -3.1,4.3 -2.3,0.8 -5,-1.5 -1.5,-1.6Z";
  return (
    <>
      {[0, 1, 2, 3, 4].map((s) => (
        <g key={s} transform={`translate(${10 + s * 13},12)`}>
          <path className="fa-pop" style={{ "--i": s }} d={star} fill={s < 4 ? G : "rgba(254,196,88,0.45)"} />
        </g>
      ))}
      <rect x="4" y="30" width="112" height="7" rx="3.5" fill={D} />
      <Bar x={4} y={30} w={104} h={7} c={G} i={1} />
      <rect x="4" y="45" width="112" height="7" rx="3.5" fill={D} />
      <Bar x={4} y={45} w={10} h={7} i={2} />
      <rect x="4" y="60" width="112" height="7" rx="3.5" fill={D} />
      <Bar x={4} y={60} w={6} h={7} i={3} />
    </>
  );
}

function Ai() {
  // 5 domande x 4 IA: ✓ dove ti nominano (azzurro), x spenta dove no.
  const grid = [
    [1, 1, 1, 0],
    [1, 1, 0, 0],
    [0, 0, 0, 0],
    [0, 1, 0, 1],
    [0, 0, 0, 0],
  ];
  return (
    <>
      {grid.map((row, r) =>
        row.map((v, c) => (
          <g key={`${r}${c}`} transform={`translate(${34 + c * 22},${8 + r * 13.5})`}>
            <g className="fa-pop" style={{ "--i": r * 4 + c }}>
              {v ? <circle r="5" fill={r < 2 ? A : G} /> : <path d="M-3,-3 L3,3 M3,-3 L-3,3" stroke="rgba(255,255,255,0.35)" strokeWidth="1.6" strokeLinecap="round" />}
            </g>
          </g>
        ))
      )}
      {[0, 1, 2, 3, 4].map((r) => (
        <rect key={r} x="4" y={5.5 + r * 13.5} width="20" height="5" rx="2.5" fill={D} />
      ))}
    </>
  );
}

function Seo() {
  const rows = [
    [4, 70],
    [6, 52],
    [14, 30],
  ];
  return (
    <>
      {rows.map(([pos, w], r) => (
        <g key={r}>
          <rect x="4" y={8 + r * 22} width="60" height="6" rx="3" fill={D} />
          <Bar x={4} y={8 + r * 22} w={w * 0.85} i={r} c="rgba(255,255,255,0.75)" />
          <g transform={`translate(92,${11 + r * 22})`}>
           <g className="fa-pop" style={{ "--i": r + 1 }}>
            <rect x="-16" y="-8" width="32" height="16" rx="8" fill={pos <= 5 ? A : "rgba(255,255,255,0.12)"} />
            <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="700" fill={pos <= 5 ? "#00121f" : "#fff"}>
              #{pos}
            </text>
           </g>
          </g>
        </g>
      ))}
    </>
  );
}

function Social() {
  const h = [40, 32, 32, 24, 16];
  return (
    <>
      <line x1="4" y1="66" x2="116" y2="66" stroke={D} strokeWidth="1.5" />
      {h.map((v, i) => (
        <rect key={i} className="fa-rise" style={{ "--i": i }} x={10 + i * 21} y={66 - v * 1.3} width="13" height={v * 1.3} rx="3" fill={i === 0 ? G : A} />
      ))}
    </>
  );
}

function Site() {
  // Tachimetro al 51/100.
  const L = Math.PI * 44;
  return (
    <>
      <path d="M16,62 A44,44 0 0 1 104,62" fill="none" stroke={D} strokeWidth="9" strokeLinecap="round" />
      <path className="fa-arc" style={{ "--len": L, "--val": L * 0.51 }} d="M16,62 A44,44 0 0 1 104,62" fill="none" stroke={G} strokeWidth="9" strokeLinecap="round" strokeDasharray={L} />
      <text x="60" y="60" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff" className="fa-pop" style={{ "--i": 3 }}>
        51
      </text>
    </>
  );
}

function Priorities() {
  const pts = [
    [40, 20, 1],
    [52, 34, 1],
    [70, 18, 0],
    [94, 36, 0],
    [30, 58, 0],
  ];
  return (
    <>
      <path d="M8,4 L8,66 L116,66" fill="none" stroke={D} strokeWidth="1.5" />
      <rect className="fa-pop" style={{ "--i": 0 }} x="14" y="8" width="48" height="38" rx="7" fill="rgba(254,196,88,0.14)" stroke="rgba(254,196,88,0.45)" strokeWidth="1" />
      {pts.map(([x, y, hot], i) => (
        <circle key={i} className="fa-pop" style={{ "--i": i + 1 }} cx={x} cy={y} r="5.5" fill={hot ? G : A} />
      ))}
    </>
  );
}

function Plan() {
  return (
    <>
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <rect className="fa-grow" style={{ "--i": c }} x={6 + c * 38} y="6" width="32" height="3" rx="1.5" fill={c === 0 ? G : A} />
          {[0, 1, 2].slice(0, 3 - c).map((r) => (
            <rect key={r} className="fa-pop" style={{ "--i": c * 2 + r + 1 }} x={6 + c * 38} y={18 + r * 16} width="32" height="10" rx="3" fill="rgba(255,255,255,0.14)" />
          ))}
        </g>
      ))}
    </>
  );
}

const CHARTS = { summary: Summary, maps: Maps, ai: Ai, seo: Seo, social: Social, site: Site, priorities: Priorities, plan: Plan };

export default function MiniChart({ k, className = "" }) {
  const C = CHARTS[k];
  if (!C) return null;
  return (
    <svg className={`fa-mini ${className}`} viewBox="0 0 120 72" aria-hidden="true">
      <C />
    </svg>
  );
}
