"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FA, AUDIT_PATH, HANDOFF_KEY } from "./copy";
import AuditForm from "./AuditForm";
import "@/components/home-v3/home-v3.css";
import "./free-audit.css";

// Box in fondo a ogni articolo del blog (12/12/2026): stesso form e stessi testi del box in home,
// al posto della vecchia CTA «prenota una call». La call resta come link secondario.
// variant="inline": lo stesso box dentro il testo, dal blocco ```tool free-ai-audit``` (niente anteprima né call);
// le richieste arrivano come "blog-inline", così si vede quale dei due porta di più.
const PEEK = [1, 4, 8]; // copertina, visibilità nelle IA, priorità

export default function AuditBlogBox({ locale = "en", bookingUrl, bookingLabel, variant = "end" }) {
  const t = FA[locale].home;
  const router = useRouter();
  const path = AUDIT_PATH[locale];
  const inline = variant === "inline";
  const titleId = inline ? "fa-blogbox-inline-title" : "fa-blogbox-title";
  const Title = inline ? "p" : "h2"; // dentro il testo un h2 entrerebbe nella struttura dell'articolo

  const sent = (r) => {
    try {
      sessionStorage.setItem(HANDOFF_KEY, JSON.stringify(r));
    } catch {
      /* senza sessionStorage la pagina mostra il form: la richiesta è comunque registrata */
    }
    router.push(path);
  };

  return (
    <section id={inline ? undefined : "audit"} className={`hv3 fa-blogbox${inline ? " fa-blogbox--inline" : ""}`} aria-labelledby={titleId}>
      <div className="fa-blogbox__head">
        <div>
          <span className="hv3-eyebrow">{t.eyebrow}</span>
          <Title id={titleId} className="fa-blogbox__title font-display">
            {t.title}
          </Title>
          <p className="fa-blogbox__lead">{t.lead}</p>
        </div>
        {inline ? null : (
          <Link className="fa-peek fa-blogbox__peek" href={`${path}#sample`} aria-label={t.sample}>
            {PEEK.map((p, i) => (
              <img key={p} className={`fa-peek__p is-${i}`} src={`/assets/free-ai-audit/sample/${locale}/p${p}.webp`} width="1600" height="1131" alt="" loading="lazy" />
            ))}
          </Link>
        )}
      </div>
      <AuditForm locale={locale} compact from={inline ? "blog-inline" : "blog"} onSent={sent} idPrefix={inline ? "fai" : "fab"} />
      <div className="fa-blogbox__links">
        <Link href={`${path}#sample`}>
          {t.sample} <span aria-hidden="true">→</span>
        </Link>
        {!inline && bookingUrl ? (
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
            {bookingLabel}
          </a>
        ) : null}
      </div>
    </section>
  );
}
