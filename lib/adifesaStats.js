/* ADifesa case-study numbers, formatted per locale ("en" | "it" | "pt").
   The raw numbers live in data/adifesa-stats.json, rewritten on the 1st of each month by
   ~/Automations/server/case-study-refresh. "3 in 10 become clients" is the association's own figure
   and stays in the copy; "about N new clients" here is 30% of the complete records. */
import S from "@/data/adifesa-stats.json";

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

const ymd = (s) => s.split("-").map(Number);
const num = (n, l) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, SEP[l].k);
const pct = (part, total, l, digits) => `${((part * 100) / total).toFixed(digits).replace(".", SEP[l].d)}%`;
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const dayIt = (d) => (d === 1 ? "1°" : String(d));
const alIt = (d) => (d === 8 || d === 11 ? "all'" : "al ");
const ordEn = (d) => d + (d % 10 === 1 && d !== 11 ? "st" : d % 10 === 2 && d !== 12 ? "nd" : d % 10 === 3 && d !== 13 ? "rd" : "th");

function ranges(l) {
  const [ys, ms, ds] = ymd(S.start);
  const [ye, me, de] = ymd(S.end);
  const same = ys === ye;
  const M = MONTHS[l], Sh = SHORT[l];
  if (l === "en") {
    return {
      range: same ? `${M[ms - 1]} ${ds} to ${M[me - 1]} ${de}, ${ye}` : `${M[ms - 1]} ${ds}, ${ys} to ${M[me - 1]} ${de}, ${ye}`,
      rangeDM: same ? `${ds} ${M[ms - 1]} to ${de} ${M[me - 1]} ${ye}` : `${ds} ${M[ms - 1]} ${ys} to ${de} ${M[me - 1]} ${ye}`,
      rangeShort: same ? `${ds} ${Sh[ms - 1]} to ${de} ${Sh[me - 1]} ${ye}` : `${ds} ${Sh[ms - 1]} ${ys} to ${de} ${Sh[me - 1]} ${ye}`,
    };
  }
  if (l === "it") {
    return {
      range: same ? `${dayIt(ds)} ${M[ms - 1]} ${alIt(de)}${de} ${M[me - 1]} ${ye}` : `${dayIt(ds)} ${M[ms - 1]} ${ys} ${alIt(de)}${de} ${M[me - 1]} ${ye}`,
      rangeNum: same ? `${ds}/${ms} ${alIt(de)}${de}/${me}/${ye}` : `${ds}/${ms}/${ys} ${alIt(de)}${de}/${me}/${ye}`,
    };
  }
  return {
    range: same ? `${ds} de ${M[ms - 1]} a ${de} de ${M[me - 1]} de ${ye}` : `${ds} de ${M[ms - 1]} de ${ys} a ${de} de ${M[me - 1]} de ${ye}`,
    rangeNum: same ? `${ds}/${ms} a ${de}/${me}/${ye}` : `${ds}/${ms}/${ys} a ${de}/${me}/${ye}`,
  };
}

/* Partial-month wording, only while the last month is incomplete (the seed; the monthly runs end on a month's last day). */
function partial(l) {
  if (!S.partial_last_month) return { aria: "", note: null, suffix: "" };
  const [, me, de] = ymd(S.end);
  const name = MONTHS[l][me - 1];
  if (l === "en") return { aria: ` (through the ${ordEn(de)})`, note: `${name} through the ${ordEn(de)} (partial).` };
  if (l === "it") return { aria: ` (fino al ${de})`, note: `${cap(name)} fino al ${de} (dato parziale).` };
  return { aria: ` (até ao dia ${de})`, note: `${cap(name)} até ao dia ${de} (dados parciais).` };
}

function charts(l) {
  const first = ymd(S.monthly[0].month + "-01")[0];
  const last = ymd(S.monthly[S.monthly.length - 1].month + "-01")[0];
  const M = MONTHS[l];
  const name = (month) => M[ymd(month + "-01")[1] - 1];
  const label = (month) => SHORT[l][ymd(month + "-01")[1] - 1];
  const p = partial(l);
  const span = first === last;
  const fm = name(S.monthly[0].month), lm = name(S.monthly[S.monthly.length - 1].month);
  const conv = S.monthly.map((m) => `${name(m.month)} ${m.conversations}`).join(", ");
  const ig = S.monthly.map((m) => `${name(m.month)} ${m.ig_qualified}`).join(", ");
  const head = {
    en: span ? `Conversations handled each month of ${first}` : `Conversations handled each month from ${fm} ${first} to ${lm} ${last}`,
    it: span ? `Conversazioni gestite ogni mese del ${first}` : `Conversazioni gestite ogni mese da ${fm} ${first} a ${lm} ${last}`,
    pt: span ? `Conversas tratadas em cada mês de ${first}` : `Conversas tratadas em cada mês de ${fm} de ${first} a ${lm} de ${last}`,
  }[l];
  const igHead = { en: "Qualified contacts coming from Instagram", it: "Contatti qualificati arrivati da Instagram", pt: "Contactos qualificados vindos do Instagram" }[l];
  return {
    chart: {
      months: S.monthly.map((m) => ({ label: label(m.month), value: m.conversations })),
      ariaLabel: `${head}: ${conv}${p.aria}.`,
      year: span ? String(first) : `${first}-${last}`,
      partialSuffix: p.note ? ` ${p.note}` : "",
    },
    igChart: {
      months: S.monthly.map((m) => ({ label: label(m.month), value: m.ig_qualified })),
      ariaLabel: `${igHead}: ${ig}${p.aria}.`,
      note: p.note,
    },
  };
}

export default function adifesaStats(l) {
  const months = S.months <= 24 ? WORDS[l][S.months - 1] : String(S.months);
  return {
    raw: S,
    total: num(S.conversations, l),
    people: num(S.people, l),
    qualified: num(S.qualified, l),
    complete: num(S.complete, l),
    clients: num(Math.round(S.complete * 0.3), l),
    handed: num(S.handed, l),
    handedPct: pct(S.handed, S.conversations, l, 1),
    dms: num(S.dms, l),
    privateReplies: num(S.private_replies, l),
    publicReplies: num(S.public_replies, l),
    fromAds: num(S.from_ads, l),
    fromPosts: num(S.from_posts, l),
    fromDms: num(S.from_dms, l),
    afterHours: num(S.after_hours, l),
    afterHoursPct: pct(S.after_hours, S.dms, l, 1),
    afterHoursPctRound: pct(S.after_hours, S.dms, l, 0),
    weekdays: num(S.after_hours_weekdays, l),
    weekend: num(S.after_hours_weekend, l),
    night: num(S.night, l),
    postsTracked: num(S.posts_tracked, l),
    postsMuted: num(S.posts_muted, l),
    months,
    monthsCap: cap(months),
    ...ranges(l),
    ...charts(l),
  };
}
