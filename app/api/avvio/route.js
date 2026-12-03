// Modulo di avvio cliente (/it/avvio): il cliente sceglie come deve comportarsi il
// suo assistente (commenti, messaggi, contatti, passaggio a una persona, avvisi...).
// Come /api/contact: upsert del contatto in GoHighLevel, tag "modulo-avvio" e le
// risposte scritte come nota sul contatto. Qui la nota E' il contenuto: se non si
// salva, il modulo riceve un errore (la pagina tiene comunque una copia locale).
const GHL_UPSERT_URL = "https://services.leadconnectorhq.com/contacts/upsert";
const ghlNotesUrl = (contactId) => `https://services.leadconnectorhq.com/contacts/${contactId}/notes`;
// `tags` sull'upsert sostituisce quelli esistenti: si aggiungono con l'endpoint dedicato.
const ghlTagsUrl = (contactId) => `https://services.leadconnectorhq.com/contacts/${contactId}/tags`;
const GHL_NOTE_USER_ID = process.env.GHL_USER_ID || "YabuGXVJOw3apas82kit";

const clean = (v, max = 4000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const slug = (v) =>
  String(v)
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

function buildNote({ company, name, email, phone, role, answers }) {
  const lines = ["MODULO DI AVVIO automis.ai/it/avvio", `Azienda: ${company}`, `Compilato da: ${name}${role ? ` (${role})` : ""}`, `Email: ${email}`];
  if (phone) lines.push(`Telefono: ${phone}`);
  let section = "";
  for (const a of answers) {
    if (a.section !== section) {
      section = a.section;
      lines.push("", `== ${section.toUpperCase()} ==`);
    }
    lines.push(`- ${a.question}`, `  ${a.answer || "(nessuna risposta)"}`);
  }
  return lines.join("\n");
}

export async function POST(req) {
  try {
    const body = (await req.json().catch(() => null)) || {};
    const company = clean(body.company, 200);
    const name = clean(body.name, 200);
    const email = clean(body.email, 200);
    const phone = clean(body.phone, 50);
    const role = clean(body.role, 200);
    const answers = (Array.isArray(body.answers) ? body.answers : [])
      .slice(0, 200)
      .map((a) => ({ section: clean(a?.section, 120), question: clean(a?.question, 300), answer: clean(a?.answer) }))
      .filter((a) => a.question);

    if (!company || !name) return new Response("Missing company or name", { status: 400 });
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response("Missing or invalid email", { status: 400 });
    }

    const token = process.env.GHL_API_KEY;
    const locationId = process.env.GHL_LOCATION_ID;
    if (!token || !locationId) {
      console.error("GHL_API_KEY / GHL_LOCATION_ID not set, onboarding form not saved:", company, email);
      return new Response("Service not configured", { status: 503 });
    }

    const headers = {
      Authorization: `Bearer ${token}`,
      Version: "2021-07-28",
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    const res = await fetch(GHL_UPSERT_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        locationId,
        email,
        name,
        phone: phone || undefined,
        companyName: company,
        source: "modulo-avvio",
      }),
    });
    if (!res.ok) {
      console.error("GHL upsert failed:", res.status, await res.text());
      return new Response("Upstream error", { status: 502 });
    }
    const data = await res.json().catch(() => null);
    const contactId = data?.contact?.id || data?.id;
    if (!contactId) {
      console.error("GHL upsert returned no contact id, onboarding answers not saved:", company, email);
      return new Response("Upstream error", { status: 502 });
    }

    // La nota e' il contenuto del modulo: deve riuscire.
    const noteRes = await fetch(ghlNotesUrl(contactId), {
      method: "POST",
      headers,
      body: JSON.stringify({ body: buildNote({ company, name, email, phone, role, answers }), userId: GHL_NOTE_USER_ID }),
    });
    if (!noteRes.ok) {
      console.error("GHL note failed:", noteRes.status, await noteRes.text());
      return new Response("Upstream error", { status: 502 });
    }

    // Best effort: il tag serve solo a ritrovarlo.
    try {
      await fetch(ghlTagsUrl(contactId), {
        method: "POST",
        headers,
        body: JSON.stringify({ tags: ["modulo-avvio", `cliente:${slug(company)}`] }),
      });
    } catch (err) {
      console.error("GHL tags error:", err);
    }

    return new Response("OK", { status: 200 });
  } catch (err) {
    console.error("Onboarding form API error:", err);
    return new Response("Internal Server Error", { status: 500 });
  }
}

export const dynamic = "force-dynamic";
