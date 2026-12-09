// Testi del modulo email delle guide (variante ?via=mail). Senza dipendenze: li importano sia il client sia il server.
// Il testo della spunta è anche la PROVA del consenso: finisce nella nota GHL del contatto. Se lo cambi, cambia la prova.
export const VIA_MAIL = "mail";
export const CONSENSO_TESTO = "Mi iscrivo e ricevo la guida, più le prossime sull'IA nel mio lavoro. Poche mail, mi cancello con un clic.";
// Guida non ancora uscita («Avvisami», ?via=mail): stessa logica, ma si promette l'avviso e non la guida. Anche questo testo è la prova del consenso.
export const CONSENSO_AVVISO_TESTO = "Mi iscrivo: mi avvisate quando esce la guida, più le prossime sull'IA nel mio lavoro. Poche mail, mi cancello con un clic.";
export const CONTATTO_EMAIL = "luca@automis.ai";

/** ?via=mail (o ?via=email, scritto a mano) -> "mail", qualunque altro valore (o niente) -> "". */
export function parseVia(raw) {
  const v = String(Array.isArray(raw) ? raw[0] : raw || "").trim().toLowerCase();
  return v === VIA_MAIL || v === "email" ? VIA_MAIL : "";
}

/** Aggiunge ?via=mail a un indirizzo interno (mantiene query e hash esistenti). Senza `via` lo lascia com'è. */
export function withVia(href, via) {
  if (via !== VIA_MAIL) return href;
  const [base, hash] = String(href).split("#");
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}via=${VIA_MAIL}${hash ? `#${hash}` : ""}`;
}
