// Testi del modulo email delle guide (variante ?via=mail). Senza dipendenze: li importano sia il client sia il server.
// Il testo della spunta è anche la PROVA del consenso: finisce nella nota GHL del contatto. Se lo cambi, cambia la prova.
export const VIA_MAIL = "mail";
export const CONSENSO_TESTO = "Mandami anche le prossime guide e cosa cambia con l'IA nel mio lavoro. Poche mail, solo cose utili. Ti cancelli con un clic.";

/** ?via=mail -> "mail", qualunque altro valore (o niente) -> "". */
export function parseVia(raw) {
  const v = String(Array.isArray(raw) ? raw[0] : raw || "").trim().toLowerCase();
  return v === VIA_MAIL ? VIA_MAIL : "";
}

/** Aggiunge ?via=mail a un indirizzo interno (mantiene query e hash esistenti). Senza `via` lo lascia com'è. */
export function withVia(href, via) {
  if (via !== VIA_MAIL) return href;
  const [base, hash] = String(href).split("#");
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}via=${VIA_MAIL}${hash ? `#${hash}` : ""}`;
}
