/* Clínica Santa Maria case-study numbers, formatted per locale ("en" | "it" | "pt").
   The raw numbers live in data/clinica-stats.json, rewritten on the 1st of each month by
   ~/Automations/server/case-study-refresh. Every page that quotes the clinic reads them from here,
   so the job only ever touches the JSON. */
import S from "@/data/clinica-stats.json";

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  it: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
  pt: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"],
};
const SHORT = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  it: ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"],
  pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
};
const WORDS = {
  en: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "twenty-one", "twenty-two", "twenty-three", "twenty-four"],
  it: ["un", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove", "venti", "ventuno", "ventidue", "ventitré", "ventiquattro"],
  pt: ["um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze", "treze", "catorze", "quinze", "dezasseis", "dezassete", "dezoito", "dezanove", "vinte", "vinte e um", "vinte e dois", "vinte e três", "vinte e quatro"],
};
const SEP = { en: { k: ",", d: "." }, it: { k: ".", d: "," }, pt: { k: ".", d: "," } };

const ymd = (s) => s.split("-").map(Number); // "2026-11-30" -> [2026, 11, 30]

function num(n, l) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, SEP[l].k);
}

/* Largest-remainder rounding, so the three shares always add up to 100%. */
function shares(parts, total) {
  const raw = parts.map((p) => (p * 100) / total);
  const out = raw.map(Math.floor);
  let left = 100 - out.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left-- > 0) out[i] += 1; });
  return out.map((p) => `${p}%`);
}

/* "1° febbraio" for the 1st in Italian, plain number otherwise. */
const dayIt = (d) => (d === 1 ? "1°" : String(d));
/* "al 30" but "all'8" and "all'11" in Italian. */
const alIt = (d) => (d === 8 || d === 11 ? "all'" : "al ");

/* "il 57%" but "l'8%", "l'11%", "l'80%" in Italian. */
const ilIt = (p) => { const n = parseInt(p, 10); return (n === 1 || n === 8 || n === 11 || (n >= 80 && n < 90) ? "l'" : "il ") + p; };
const ordEn = (d) => d + (d % 10 === 1 && d !== 11 ? "st" : d % 10 === 2 && d !== 12 ? "nd" : d % 10 === 3 && d !== 13 ? "rd" : "th");

function ranges(l) {
  const [ys, ms, ds] = ymd(S.start);
  const [ye, me, de] = ymd(S.end);
  const same = ys === ye;
  const M = MONTHS[l], Sh = SHORT[l];
  if (l === "en") {
    return {
      endDate: `${M[me - 1]} ${de}`,
      range: same ? `${M[ms - 1]} ${ds} to ${M[me - 1]} ${de}, ${ye}` : `${M[ms - 1]} ${ds}, ${ys} to ${M[me - 1]} ${de}, ${ye}`,
      rangeDM: same ? `${ds} ${M[ms - 1]} to ${de} ${M[me - 1]} ${ye}` : `${ds} ${M[ms - 1]} ${ys} to ${de} ${M[me - 1]} ${ye}`,
      rangeShort: same ? `${ds} ${Sh[ms - 1]} to ${de} ${Sh[me - 1]} ${ye}` : `${ds} ${Sh[ms - 1]} ${ys} to ${de} ${Sh[me - 1]} ${ye}`,
    };
  }
  if (l === "it") {
    return {
      alEnd: `${alIt(de)}${de} ${M[me - 1]}`,
      range: same ? `${dayIt(ds)} ${M[ms - 1]} ${alIt(de)}${de} ${M[me - 1]} ${ye}` : `${dayIt(ds)} ${M[ms - 1]} ${ys} ${alIt(de)}${de} ${M[me - 1]} ${ye}`,
      rangeNum: same ? `${ds}/${ms} ${alIt(de)}${de}/${me}/${ye}` : `${ds}/${ms}/${ys} ${alIt(de)}${de}/${me}/${ye}`,
    };
  }
  return {
    endDate: `${de} de ${M[me - 1]}`,
    range: same ? `${ds} de ${M[ms - 1]} a ${de} de ${M[me - 1]} de ${ye}` : `${ds} de ${M[ms - 1]} de ${ys} a ${de} de ${M[me - 1]} de ${ye}`,
    rangeNum: same ? `${ds}/${ms} a ${de}/${me}/${ye}` : `${ds}/${ms}/${ys} a ${de}/${me}/${ye}`,
  };
}

function chart(l) {
  const first = ymd(S.monthly[0].month + "-01")[0];
  const last = ymd(S.monthly[S.monthly.length - 1].month + "-01")[0];
  const M = MONTHS[l];
  const months = S.monthly.map(({ month, calls }) => {
    const [, m] = ymd(month + "-01");
    return { label: SHORT[l][m - 1], value: calls };   // the year range sits under the chart
  });
  const list = S.monthly.map(({ month, calls }) => `${M[ymd(month + "-01")[1] - 1]} ${calls}`).join(", ");
  const [, me, de] = ymd(S.end);
  const span = first === last;
  const lastName = M[me - 1];
  const fm = M[ymd(S.monthly[0].month + "-01")[1] - 1];
  let ariaLabel, note = null;
  if (l === "en") {
    ariaLabel = `Calls the assistant received each month ${span ? `of ${first}` : `from ${fm} ${first} to ${lastName} ${last}`}: ${list}${S.partial_last_month ? ` (through the ${ordEn(de)})` : ""}.`;
    if (S.partial_last_month) note = `${lastName} through the ${ordEn(de)} (partial).`;
  } else if (l === "it") {
    ariaLabel = `Chiamate arrivate all'assistente ogni mese ${span ? `del ${first}` : `da ${fm} ${first} a ${lastName} ${last}`}: ${list}${S.partial_last_month ? ` (fino al ${de})` : ""}.`;
    if (S.partial_last_month) note = `${lastName[0].toUpperCase() + lastName.slice(1)} fino al ${de} (dato parziale).`;
  } else {
    ariaLabel = `Chamadas recebidas pelo assistente em cada mês ${span ? `de ${first}` : `de ${fm} de ${first} a ${lastName} de ${last}`}: ${list}${S.partial_last_month ? ` (até ao dia ${de})` : ""}.`;
    if (S.partial_last_month) note = `${lastName[0].toUpperCase() + lastName.slice(1)} até ao dia ${de} (dados parciais).`;
  }
  return { months, ariaLabel, year: span ? String(first) : `${first}-${last}`, note };
}

export default function clinicaStats(l) {
  const [pc, pt, ph] = shares([S.closed, S.transferred, S.hung_up], S.total);
  const pa = `${Math.round((S.after_hours_or_overlap * 100) / S.total)}%`;
  const min = Math.floor(S.avg_seconds / 60), sec = S.avg_seconds % 60;
  return {
    raw: S,
    total: num(S.total, l),
    closed: num(S.closed, l),
    transferred: num(S.transferred, l),
    hungUp: num(S.hung_up, l),
    bookings: num(S.bookings, l),
    afterHours: num(S.after_hours_or_overlap, l),
    afterHoursPerMonth: num(S.after_hours_per_month, l),
    people: num(S.people, l),
    avgLen: `${min} min ${sec} s`,
    hours: S.hours.toFixed(1).replace(".", SEP[l].d),
    pctClosed: pc,
    pctTransferred: pt,
    pctHungUp: ph,
    pctAfterHours: pa,
    ilClosed: ilIt(pc),
    ilAfterHours: ilIt(pa),
    months: S.months <= 24 ? WORDS[l][S.months - 1] : String(S.months),
    ...ranges(l),
    chart: chart(l),
  };
}
