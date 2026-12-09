"use client";
import { useRef } from "react";
import dynamic from "next/dynamic";
import "./home-v3.css";

// Stesso sfondo della hero della home («Ordine dal caos»), che arriva dopo il testo.
const OrderBg = dynamic(() => import("./OrderBg"), { ssr: false });

/*
  Hero delle pagine interne (Sistemi IA e hub): la luce della home, ma alta circa due terzi dello schermo, centrata,
  un solo bottone. Mockup approvato il 13/10: ~/Automations/sandbox/web-motion/systems-v3/.
  - title + highlight: le parole di `highlight` vanno in blu (le parole corte restano attaccate alla successiva).
  - pain: riga «Il problema» opzionale, la stessa frase della scheda sulla home.
  - cta: { label, href } (di solito un'ancora alla prima sezione).
*/
function splitTitle(title, highlight) {
  const i = highlight ? title.indexOf(highlight) : -1;
  if (i < 0) return [title, "", ""];
  const glued = highlight.replace(/(^|\s)(\p{L}{1,2}) (?=\S)/gu, "$1$2 ");
  return [title.slice(0, i), glued, title.slice(i + highlight.length)];
}

/* titleLogo { word, src, alt }: al posto della parola `word` nel titolo compare il logo (es. «WooCommerce» → bolla Woo). */
function withLogo(text, logo) {
  if (!logo || !text.includes(logo.word)) return text;
  const [a, b] = text.split(logo.word);
  return (
    <>
      {a}
      <img className="hv3-h1__logo" src={logo.src} alt={logo.alt} />
      {b}
    </>
  );
}

export default function PageHeroV3({ eyebrow, title, highlight, lead, pain, painLabel, cta, extra, afterTitle, below, belowWide, className, id, eyebrowLogo, titleLogo, stackedTitle }) {
  const textRef = useRef(null);
  const [pre, acc, post] = splitTitle(title, highlight);
  return (
    <section id={id} className={`hv3 hv3-hero hv3-hero--compact${className ? ` ${className}` : ""}`}>
      <div className="hv3-hero__bg">
        <OrderBg textRef={textRef} />
      </div>
      <div className="hv3-hero__veil" />
      <div className="hv3-hero__in">
        <div ref={textRef} className="flex flex-col items-center">
          {eyebrow ? (
            eyebrowLogo ? (
              <div className="hv3-eyebrowrow">
                <span className="hv3-pill">{eyebrow}</span>
                <span className="hv3-eyebrowrow__sep" aria-hidden="true" />
                <img className="hv3-eyebrowrow__logo" src={eyebrowLogo.src} alt={eyebrowLogo.alt} />
                {eyebrowLogo.name ? <span className="hv3-eyebrowrow__name">{eyebrowLogo.name}</span> : null}
              </div>
            ) : (
              <span className="hv3-pill">{eyebrow}</span>
            )
          ) : null}
          <h1 className={`hv3-h1 hv3-h1--page font-display${stackedTitle ? " hv3-h1--stack" : ""}`}>
            {withLogo(pre, titleLogo)}
            {acc ? <em>{withLogo(acc, titleLogo)}</em> : null}
            {stackedTitle ? <span className="hv3-h1__rest">{withLogo(post.trimStart(), titleLogo)}</span> : withLogo(post, titleLogo)}
          </h1>
          {afterTitle ? <div className="hv3-hero__after">{afterTitle}</div> : null}
          {lead ? <p className="hv3-hero__lead">{lead}</p> : null}
          {pain ? (
            <div className="hv3-pain">
              <b>{painLabel}</b>
              <span>{pain}</span>
            </div>
          ) : null}
          {cta ? (
            <div className="hv3-ctas">
              <a className="hv3-btn hv3-btn--p" href={cta.href}>
                {cta.label} <span aria-hidden="true">&nbsp;↓</span>
              </a>
            </div>
          ) : null}
          {extra ? <div className="hv3-hero__extra v2-phero__extra">{extra}</div> : null}
          {below ? <div className={`hv3-hero__below${belowWide ? " hv3-hero__below--wide" : ""}`}>{below}</div> : null}
        </div>
      </div>
    </section>
  );
}
