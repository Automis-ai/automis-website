"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FA, AUDIT_PATH, HANDOFF_KEY, localeOf } from "./copy";
import AuditForm from "./AuditForm";
import "./free-audit.css";

// Box in home al posto dell'Opportunity Finder (10/12/2026): link + email, poi la pagina dell'audit
// si apre con la schermata di attesa già in alto (la richiesta parte da qui).
const PEEK = [1, 4, 8]; // copertina, visibilità nelle IA, priorità

export default function AuditHomeBox() {
  const locale = localeOf(usePathname());
  const t = FA[locale].home;
  const router = useRouter();
  const path = AUDIT_PATH[locale];

  const sent = (r) => {
    try {
      sessionStorage.setItem(HANDOFF_KEY, JSON.stringify(r));
    } catch {
      /* senza sessionStorage la pagina mostra il form: la richiesta è comunque registrata */
    }
    router.push(path);
  };

  return (
    <section id="audit" className="hv3 fa-homebox">
      <div className="fa-homebox__in">
        <div className="fa-homebox__text">
          <span className="hv3-eyebrow">{t.eyebrow}</span>
          <h2 className="hv3-h2 font-display">{t.title}</h2>
          <p className="fa-homebox__lead">{t.lead}</p>
          <AuditForm locale={locale} compact from="home" onSent={sent} idPrefix="fah" />
          <Link className="fa-homebox__more" href={`${path}#sample`}>
            {t.sample} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <Link className="fa-peek" href={`${path}#sample`} aria-label={t.sample}>
          {PEEK.map((p, i) => (
            <img key={p} className={`fa-peek__p is-${i}`} src={`/assets/free-ai-audit/sample/${locale}/p${p}.webp`} width="1600" height="1131" alt="" loading="lazy" />
          ))}
        </Link>
      </div>
    </section>
  );
}
