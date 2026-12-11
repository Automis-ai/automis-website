// Metadata delle tre pagine dell'audit IA gratuito (server). Gli hreflang dichiarano i gemelli con slug diversi:
// il LanguageSwitcher li legge dalla pagina, quindi /free-ai-audit <-> /it/audit-ia-gratuito <-> /pt/auditoria-ia-gratuita.
const BASE = "https://automis.ai";
const PATHS = { en: "/free-ai-audit", it: "/it/audit-ia-gratuito", pt: "/pt/auditoria-ia-gratuita" };

const M = {
  en: {
    title: "Free AI Audit for Your Business | Automis",
    description:
      "Drop your website or Google listing link and get a free 9-page audit: Google reviews, AI visibility on ChatGPT and Gemini, search, social and website, with the 3 things to fix first.",
    og: "Free AI audit: how Google and AI see your business",
  },
  it: {
    title: "Audit IA gratuito per la tua attività | Automis",
    description:
      "Lascia il link del sito o della scheda Google e ricevi gratis un audit di 9 pagine: recensioni, visibilità su ChatGPT e Gemini, Google, social e sito, con le 3 cose da sistemare per prime.",
    og: "Audit IA gratuito: come ti vedono Google e l'IA",
  },
  pt: {
    title: "Auditoria IA gratuita para o seu negócio | Automis",
    description:
      "Deixe o link do seu site ou da ficha no Google e receba grátis uma auditoria de 9 páginas: avaliações, visibilidade no ChatGPT e Gemini, Google, redes sociais e site, com as 3 coisas a resolver primeiro.",
    og: "Auditoria IA gratuita: como o Google e a IA o veem",
  },
};

export function auditMetadata(locale) {
  const m = M[locale];
  const url = `${BASE}${PATHS[locale]}`;
  const img = `/assets/og/free-ai-audit-${locale}.png`;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: url,
      languages: {
        en: `${BASE}${PATHS.en}`,
        "it-IT": `${BASE}${PATHS.it}`,
        "pt-PT": `${BASE}${PATHS.pt}`,
        "x-default": `${BASE}${PATHS.en}`,
      },
    },
    openGraph: {
      title: m.og,
      description: m.description,
      url,
      siteName: "Automis",
      type: "website",
      images: [{ url: img, width: 1200, height: 630, alt: m.og }],
    },
    twitter: { card: "summary_large_image", title: m.og, description: m.description, images: [img] },
  };
}
