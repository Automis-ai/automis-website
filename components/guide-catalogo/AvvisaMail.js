"use client";

import { useState } from "react";
import EmailForm from "./EmailForm";

// Guide «in arrivo» nelle pagine ?via=mail: «Avvisami» apre il modulo email (al posto del pulsante WhatsApp).
export default function AvvisaMail({ guida, source = "", rif = "", target = "" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {open ? null : <button type="button" className="btn gold sm" onClick={() => setOpen(true)} aria-expanded="false">Avvisami</button>}
      {open ? <div className="soon-form"><EmailForm guida={guida} source={source} rif={rif} target={target} avvisami /></div> : null}
    </>
  );
}
