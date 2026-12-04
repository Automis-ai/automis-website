// Il cookie `ga_no` del browser segnato (vedi guideBlocco.js). File senza import: guideVisita.js lo usa
// ed è caricato anche nel bundle del browser, dove `node:crypto` non esiste.
export const marchiato = (req) => /(?:^|;)\s*ga_no=1(?:;|$)/.test(req.headers.get("cookie") || "");
