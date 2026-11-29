/*
  Shared case-study data for the use-cases list + detail pages.
  Two live Automis clients. Both carry production figures, aggregates only:
  no caller, patient, contact or calendar data ever leaves the client's systems.
  Keep this the single source of truth for both /use-cases and /use-cases/[slug].

  A case with `longForm: true` has its own written page and is rendered by a
  dedicated component instead of the shared challenge/solution/results template,
  so it only needs the list-card fields here (see components/use-cases/clinica).

  Localization: each case carries an `it` (Italian) and `pt` (European
  Portuguese) object with the translated version of every user-facing field.
  Non-translatable logic keys (slug, client, shortClient, logo) stay
  language-neutral. Use getCases(locale) / getCase(slug, locale);
  localize() shallow-merges the matching locale object over the base object
  for locale === "it" or "pt".
*/

import clinicaStats from "@/lib/clinicaStats";

const CE = clinicaStats("en");
const CI = clinicaStats("it");
const CP = clinicaStats("pt");

import adifesaStats from "@/lib/adifesaStats";

const AE = adifesaStats("en");
const AI = adifesaStats("it");
const AP = adifesaStats("pt");

export const CASES = [
  {
    slug: "clinica-santa-maria",
    client: "Clínica Dentária Santa Maria dos Olivais",
    shortClient: "Clínica Santa Maria dos Olivais",
    industry: "Dental clinic",
    location: "Lisbon, Portugal",
    tag: "Voice AI receptionist",
    logo: "/assets/images/client-logos/clinica-santa-maria.png",
    // Written case study with production figures: rendered by ClinicaStory, not the template.
    longForm: true,
    summary:
      "" + CE.total + " calls in " + CE.months + " months, " + CE.closed + " closed without reaching the front desk and " + CE.bookings + " appointments booked. What changed month by month, once the clinic started trusting it.",
    headline: CE.raw.months + " months on a dental clinic's phone line",
    metaDescription:
      "" + CE.total + " calls, " + CE.closed + " closed without reaching the front desk and " + CE.bookings + " appointments: how a voice assistant answers the phone at a Lisbon dental clinic.",
    it: {
      industry: "Clinica dentale",
      location: "Lisbona, Portogallo",
      tag: "Segretaria IA",
      summary:
        "" + CI.total + " chiamate in " + CI.months + " mesi, " + CI.closed + " chiuse senza passare dalla segretaria e " + CI.bookings + " appuntamenti presi. Cosa è cambiato mese per mese, da quando la clinica si è fidata.",
      headline: CI.raw.months + " mesi al telefono di una clinica dentale",
      metaDescription:
        "" + CI.total + " chiamate, " + CI.closed + " chiuse senza passare dalla segretaria e " + CI.bookings + " appuntamenti: come un assistente vocale risponde al telefono di una clinica dentale a Lisbona.",
    },
    pt: {
      industry: "Clínica dentária",
      location: "Lisboa, Portugal",
      tag: "Rececionista de voz IA",
      summary:
        "" + CP.total + " chamadas em " + CP.months + " meses, " + CP.closed + " resolvidas sem passar pela receção e " + CP.bookings + " marcações. O que mudou mês a mês, desde que a clínica passou a confiar.",
      headline: CP.raw.months + " meses ao telefone de uma clínica dentária",
      metaDescription:
        "" + CP.total + " chamadas, " + CP.closed + " resolvidas sem passar pela receção e " + CP.bookings + " marcações: como um assistente de voz atende o telefone de uma clínica dentária em Lisboa.",
    },
  },
  {
    slug: "adifesa",
    client: "Associazione ADifesa",
    shortClient: "ADifesa",
    industry: "Banking and financial protection association",
    location: "Lissone, Italy",
    tag: "Meta automation",
    logo: "/assets/images/client-logos/adifesa.png",
    // Written case study with production figures: rendered by AdifesaStory, not the template.
    longForm: true,
    summary:
      AE.total + " conversations across Facebook and Instagram comments and DMs from " + AE.rangeDM + ", and " + AE.complete + " complete records. Three in ten of those become clients, according to the association.",
    headline: "Comments and messages on Facebook and Instagram",
    metaDescription:
      AE.total + " conversations and " + AE.complete + " complete records, 3 in 10 of which become clients: how an automation handles Facebook and Instagram comments and DMs.",
    it: {
      industry: "Associazione di tutela bancaria e finanziaria",
      location: "Lissone, Italia",
      tag: "Automazione Meta",
      summary:
        AI.total + " conversazioni fra commenti e messaggi su Facebook e Instagram dal " + AI.range + ", e " + AI.complete + " schede complete. Di quelle, secondo l'associazione, 3 su 10 diventano clienti.",
      headline: "Commenti e messaggi su Facebook e Instagram",
      metaDescription:
        AI.total + " conversazioni e " + AI.complete + " schede complete, di cui 3 su 10 diventano clienti: come un'automazione gestisce commenti e messaggi su Facebook e Instagram.",
    },
    pt: {
      industry: "Associação de tutela bancária e financeira",
      location: "Lissone, Itália",
      tag: "Automação Meta",
      summary:
        AP.total + " conversas entre comentários e mensagens no Facebook e no Instagram, de " + AP.range + ", e " + AP.complete + " fichas completas. Dessas, segundo a associação, 3 em cada 10 tornam-se clientes.",
      headline: "Comentários e mensagens no Facebook e no Instagram",
      metaDescription:
        AP.total + " conversas e " + AP.complete + " fichas completas, das quais 3 em cada 10 se tornam clientes: como uma automação trata comentários e mensagens no Facebook e no Instagram.",
    },
  },
];

function localize(c, locale) {
  if (locale === "it") return { ...c, ...c.it };
  if (locale === "pt") return { ...c, ...c.pt };
  return c;
}

export function getCases(locale) {
  return CASES.map((c) => localize(c, locale));
}

export function getCase(slug, locale) {
  const c = CASES.find((x) => x.slug === slug);
  return c ? localize(c, locale) : undefined;
}
