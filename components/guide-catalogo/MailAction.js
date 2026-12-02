"use client";

import { useState } from "react";
import EmailForm from "./EmailForm";

// Nelle schede del catalogo con ?via=mail: un pulsante che apre il modulo email nella scheda (al posto di «Ricevila su WhatsApp»).
export default function MailAction({ guida, source = "", rif = "", target = "" }) {
  const [open, setOpen] = useState(false);
  return open ? (
    <EmailForm guida={guida} source={source} rif={rif} target={target} />
  ) : (
    <button type="button" className="btn gold" onClick={() => setOpen(true)} aria-expanded="false">Leggi la guida</button>
  );
}
